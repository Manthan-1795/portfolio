import nodemailer from 'nodemailer';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeText(value, maxLength) {
  return [...String(value ?? '')]
    .map((ch) => {
      const code = ch.charCodeAt(0);
      return code < 32 || code === 127 ? ' ' : ch;
    })
    .join('')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function resolveCorsOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return null;

  const normalizedOrigin = origin.replace(/\/+$/, '');
  const forwardedHost = req.headers['x-forwarded-host'];
  const host = (typeof forwardedHost === 'string' && forwardedHost.split(',')[0].trim()) || req.headers.host;

  // Always allow same-origin requests (covers production, custom domains, and Vercel preview URLs)
  if (host && (normalizedOrigin === `https://${host}` || normalizedOrigin === `http://${host}`)) {
    return origin;
  }

  const allowedEnv = process.env.ALLOWED_ORIGINS || '';
  const allowedList = allowedEnv
    .split(',')
    .map((item) => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  return allowedList.includes(normalizedOrigin) ? origin : false;
}

export default async function handler(req, res) {
  const corsOrigin = resolveCorsOrigin(req);

  if (corsOrigin === false) {
    return res.status(403).json({ ok: false, error: 'Origin not allowed.' });
  }

  if (corsOrigin) {
    res.setHeader('Access-Control-Allow-Origin', corsOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    res.setHeader('Retry-After', '900');
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please wait a few minutes before sending another message.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Invalid request body.' });
  }

  // Honeypot spam trap: bots that fill hidden fields are silently accepted without sending email
  if (typeof body.hp_field === 'string' && body.hp_field.trim().length > 0) {
    return res.status(200).json({ ok: true, message: 'Message received.' });
  }

  const name = sanitizeText(body.name, 100);
  const email = sanitizeText(body.email, 150).toLowerCase();
  const subject = sanitizeText(body.subject, 180);
  const message = String(body.message ?? '').trim().slice(0, 3000);

  if (name.length < 2) {
    return res.status(400).json({ ok: false, error: 'Please enter your name (at least 2 characters).' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (subject.length < 3) {
    return res.status(400).json({ ok: false, error: 'Please enter a subject (at least 3 characters).' });
  }
  if (message.length < 10) {
    return res.status(400).json({ ok: false, error: 'Please enter a message (at least 10 characters).' });
  }

  const smtpHost = process.env.SMTP_HOST || 'smtp-relay.brevo.com';
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === 'true';
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const mailFrom = process.env.MAIL_FROM;
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL || 'koremanthanp@gmail.com';

  if (!smtpUser || !smtpPass || !mailFrom) {
    return res.status(500).json({
      ok: false,
      error: 'Email service is not configured on the server yet.',
    });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, '<br />');

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Manthan Portfolio" <${mailFrom}>`,
      to: recipientEmail,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio] ${subject}`,
      text: `New portfolio contact message\n\nFrom: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #18181b;">
          <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
          <p>${safeMessageHtml}</p>
        </div>
      `,
    });

    return res.status(200).json({
      ok: true,
      message: 'Your message has been sent successfully.',
    });
  } catch {
    return res.status(502).json({
      ok: false,
      error: 'Failed to deliver email through Brevo SMTP. Please try again later.',
    });
  }
}
