/**
 * Secure Serverless Contact & AI Booking Endpoint (/api/contact)
 * Keeps WEB3FORMS_ACCESS_KEY strictly in server environment variables (process.env).
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    return res.status(500).json({
      success: false,
      message: 'Mail service is not configured on the server yet.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});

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

    const web3Res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const data = await web3Res.json();
    if (!web3Res.ok || !data.success) {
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
    return res.status(500).json({
      success: false,
      message: 'Server error while processing your request.'
    });
  }
}
