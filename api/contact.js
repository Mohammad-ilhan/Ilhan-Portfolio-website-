/**
 * Secure Serverless Contact & AI Booking Endpoint (/api/contact)
 * Keeps WEB3FORMS_ACCESS_KEY strictly in server environment variables (process.env).
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const accessKey = (process.env.WEB3FORMS_ACCESS_KEY || '').trim();
  if (!accessKey) {
    return res.status(500).json({
      success: false,
      message: 'Mail service is not configured on the server yet.'
    });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        body = {};
      }
    }
    body = body || {};

    // Honeypot anti-spam check
    if (body.botcheck) {
      return res.status(200).json({ success: true, message: 'Message received.' });
    }

    const name = String(body.name || '').trim().slice(0, 120);
    const email = String(body.email || '').trim().slice(0, 160);
    const subject = String(body.subject || 'New Portfolio Inquiry').trim().slice(0, 180);
    const message = String(body.message || '').trim().slice(0, 3000);
    const source = String(body.source || 'Website Contact Form').trim().slice(0, 80);

    if (name.length < 2 || email.length < 5 || message.length < 3) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your name, valid contact info, and a brief message.'
      });
    }

    const payload = {
      access_key: accessKey,
      name: name,
      email: email,
      subject: `[Ilhan Portfolio] ${subject}`,
      from_name: `${name} (${source})`,
      message: `Source: ${source}\nName: ${name}\nContact: ${email}\n\nMessage:\n${message}`
    };

    const originHeader = req.headers.origin || 'https://ilhan.vercel.app';
    const web3Res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; IlhanPortfolio/1.0)',
        Origin: originHeader,
        Referer: `${originHeader}/contact.html`
      },
      body: JSON.stringify(payload)
    });

    const rawText = await web3Res.text();
    let data = null;
    try {
      data = JSON.parse(rawText);
    } catch {
      console.error('Web3Forms non-JSON response:', web3Res.status, rawText.slice(0, 300));
      return res.status(502).json({
        success: false,
        message: `Mail provider returned status ${web3Res.status}. Please check your Web3Forms key/domain settings.`
      });
    }

    if (!web3Res.ok || !data.success) {
      console.error('Web3Forms error:', web3Res.status, data);
      return res.status(502).json({
        success: false,
        message: data.message || 'Unable to send message right now.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Your message has been sent successfully!'
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      success: false,
      message: 'Server error: ' + (err && err.message ? err.message : 'Unexpected failure')
    });
  }
}
