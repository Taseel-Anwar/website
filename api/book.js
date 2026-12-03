const recipient = 'taseel.work@gmail.com';
const timeSlots = new Set(['10:00', '11:00', '13:00', '14:00', '15:00', '16:00']);
const timezone = 'Asia/Karachi';
const requestWindowMs = 15 * 60 * 1000;
const requestLimit = 5;
const requestsByIp = new Map();

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function cleanText(value) {
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim();
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function pakistanTodayISO() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function getRateLimitReset(req, now) {
  for (const [ip, request] of requestsByIp) {
    if (now - request.startedAt >= requestWindowMs) requestsByIp.delete(ip);
  }

  const forwardedFor = req.headers['x-forwarded-for'];
  const ip = typeof forwardedFor === 'string'
    ? forwardedFor.split(',').pop().trim()
    : req.socket?.remoteAddress || 'unknown';
  const request = requestsByIp.get(ip);
  if (!request || now - request.startedAt >= requestWindowMs) {
    requestsByIp.set(ip, { startedAt: now, count: 1 });
    if (requestsByIp.size > 1000) requestsByIp.delete(requestsByIp.keys().next().value);
    return null;
  }
  if (request.count >= requestLimit) return request.startedAt + requestWindowMs;
  request.count += 1;
  return null;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;

  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 8192) {
      const error = new Error('Request is too large.');
      error.statusCode = 413;
      throw error;
    }
  }

  try {
    return JSON.parse(body);
  } catch {
    const error = new Error('Send booking details as valid JSON.');
    error.statusCode = 400;
    throw error;
  }
}

export default async function bookAppointment(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return respond(res, 405, { error: 'Use POST to send a booking request.' });
  }

  const rateLimitReset = getRateLimitReset(req, Date.now());
  if (rateLimitReset) {
    res.setHeader('Retry-After', String(Math.ceil((rateLimitReset - Date.now()) / 1000)));
    return respond(res, 429, { error: 'Too many booking requests. Please try again in a few minutes.' });
  }

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 8192) return respond(res, 413, { error: 'Booking details are too large.' });

  let input;
  try {
    input = await readBody(req);
  } catch (error) {
    return respond(res, error.statusCode || 400, { error: error.message });
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return respond(res, 400, { error: 'Booking details are required.' });
  }

  const name = typeof input.name === 'string' ? cleanText(input.name) : '';
  const email = typeof input.email === 'string' ? cleanText(input.email) : '';
  const date = typeof input.date === 'string' ? input.date : '';
  const time = typeof input.time === 'string' ? input.time : '';
  const note = typeof input.note === 'string' ? cleanText(input.note) : '';

  if (!name || name.length > 100) return respond(res, 400, { error: 'Enter your name (up to 100 characters).' });
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return respond(res, 400, { error: 'Enter a valid email address.' });
  }
  if (note.length > 1000) return respond(res, 400, { error: 'Keep your note under 1,000 characters.' });
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    return respond(res, 400, { error: 'Choose a valid appointment date.' });
  }

  const today = pakistanTodayISO();
  const lastBookableDay = new Date(`${today}T00:00:00Z`);
  lastBookableDay.setUTCDate(lastBookableDay.getUTCDate() + 28);
  const lastBookableISO = lastBookableDay.toISOString().slice(0, 10);
  const weekday = new Date(`${date}T00:00:00Z`).getUTCDay();
  if (date <= today || date > lastBookableISO || weekday === 0 || weekday === 6) {
    return respond(res, 400, { error: 'Choose a weekday within the next 28 days.' });
  }
  if (!timeSlots.has(time)) return respond(res, 400, { error: 'Choose one of the listed appointment times.' });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return respond(res, 503, { error: 'Booking email is not configured yet. Please email taseel.work@gmail.com directly.' });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeNote = escapeHtml(note || 'No note provided.');
  const text = [
    'New website appointment request',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Date: ${date}`,
    `Time: ${time} PKT`,
    `Timezone: Pakistan Standard Time (${timezone})`,
    '',
    'What they would like to discuss:',
    note || 'No note provided.'
  ].join('\n');

  let resendResponse;
  try {
    resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: email,
        subject: `Website call request: ${name} — ${date} ${time} PKT`,
        text,
        html: `<h2>New website appointment request</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Date:</strong> ${date}</p><p><strong>Time:</strong> ${time} PKT</p><p><strong>Timezone:</strong> Pakistan Standard Time (${timezone})</p><p><strong>What they would like to discuss:</strong><br>${safeNote.replace(/\n/g, '<br>')}</p>`
      })
    });
  } catch (error) {
    console.error('Resend request failed:', error instanceof Error ? error.message : 'network error');
    return respond(res, 502, { error: 'Could not deliver your request right now. Please try again or email taseel.work@gmail.com.' });
  }

  if (!resendResponse.ok) {
    console.error('Resend rejected booking email with status:', resendResponse.status);
    return respond(res, 502, { error: 'Could not deliver your request right now. Please try again or email taseel.work@gmail.com.' });
  }

  return respond(res, 200, { ok: true });
}
