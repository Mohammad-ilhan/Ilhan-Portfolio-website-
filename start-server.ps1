param(
    [int]$Port = 8000,
    [string]$Root = $PSScriptRoot
)

$Root = [System.IO.Path]::GetFullPath($Root)
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Prefixes.Add("http://127.0.0.1:$Port/")

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
    ".ttf"  = "font/ttf"
    ".otf"  = "font/otf"
    ".eot"  = "application/vnd.ms-fontobject"
    ".mp4"  = "video/mp4"
    ".webm" = "video/webm"
    ".map"  = "application/json"
    ".txt"  = "text/plain; charset=utf-8"
}

$pool = [runspacefactory]::CreateRunspacePool(1, 12)
$pool.Open()

$handlerScript = {
    param($context, $Root, $mimeTypes)
    $request = $context.Request
    $response = $context.Response
    try {
        $rawPath = [System.Uri]::UnescapeDataString($request.Url.AbsolutePath)
        if ($rawPath -eq "/" -or [string]::IsNullOrWhiteSpace($rawPath)) {
            $rawPath = "/index.html"
        }

        $relative = $rawPath.TrimStart("/\").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
        $filePath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($Root, $relative))

        if (-not $filePath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) {
            $response.StatusCode = 403
            $bytes = [System.Text.Encoding]::UTF8.GetBytes("403 Forbidden")
            $response.ContentType = "text/plain"
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
            return
        }

        if (Test-Path -LiteralPath $filePath -PathType Container) {
            $indexPath = Join-Path $filePath "index.html"
            if (Test-Path -LiteralPath $indexPath -PathType Leaf) {
                $filePath = $indexPath
            }
        }

        if (Test-Path -LiteralPath $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
            $response.ContentType = $contentType
            $response.StatusCode = 200
            $response.AddHeader("Access-Control-Allow-Origin", "*")
            $response.AddHeader("Cache-Control", "no-cache")

            $fileInfo = New-Object System.IO.FileInfo($filePath)
            $response.ContentLength64 = $fileInfo.Length

            $stream = [System.IO.File]::OpenRead($filePath)
            try {
                $buffer = New-Object byte[] 65536
                while (($bytesRead = $stream.Read($buffer, 0, $buffer.Length)) -gt 0) {
                    $response.OutputStream.Write($buffer, 0, $bytesRead)
                }
                $response.OutputStream.Flush()
            } finally {
                $stream.Dispose()
            }
        } else {
            $response.StatusCode = 404
            $notFoundBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
            $response.ContentType = "text/plain"
            $response.ContentLength64 = $notFoundBytes.Length
            $response.OutputStream.Write($notFoundBytes, 0, $notFoundBytes.Length)
        }
    } catch {
        # Ignore client disconnects
    } finally {
        try { $response.Close() } catch {}
    }
}

try {
    $listener.Start()
    Write-Host "==================================================" -ForegroundColor Green
    Write-Host " Portfolio server live at: http://localhost:$Port/" -ForegroundColor Cyan
    Write-Host " Alternate:               http://127.0.0.1:$Port/" -ForegroundColor Cyan
    Write-Host " Press Ctrl+C to stop." -ForegroundColor Gray
    Write-Host "==================================================" -ForegroundColor Green

    $jobs = New-Object System.Collections.ArrayList
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $ps = [powershell]::Create().AddScript($handlerScript).AddArgument($context).AddArgument($Root).AddArgument($mimeTypes)
        $ps.RunspacePool = $pool
        $handle = $ps.BeginInvoke()
        [void]$jobs.Add(@{ ps = $ps; handle = $handle })

        # Clean up completed jobs
        for ($i = $jobs.Count - 1; $i -ge 0; $i--) {
            if ($jobs[$i].handle.IsCompleted) {
                $jobs[$i].ps.EndInvoke($jobs[$i].handle)
                $jobs[$i].ps.Dispose()
                $jobs.RemoveAt($i)
            }
        }
    }
} catch {
    Write-Error $_
} finally {
    if ($listener.IsListening) {
        $listener.Stop()
    }
    $listener.Close()
    $pool.Close()
    $pool.Dispose()
}
