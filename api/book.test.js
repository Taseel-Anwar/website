import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import test from 'node:test';
import bookAppointment from './book.js';

function nextWeekdayISO() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, Number(part.value)]));
  const date = new Date(Date.UTC(values.year, values.month - 1, values.day));
  for (let i = 1; i <= 28; i += 1) {
    date.setUTCDate(date.getUTCDate() + 1);
    if (date.getUTCDay() >= 1 && date.getUTCDay() <= 5) return date.toISOString().slice(0, 10);
  }
  throw new Error('No weekday found in the booking window.');
}

async function invoke(method, payload) {
  const req = Readable.from(payload ? [JSON.stringify(payload)] : []);
  req.method = method;
  req.headers = { 'content-length': payload ? Buffer.byteLength(JSON.stringify(payload)) : 0 };

  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    end(body) { this.body = JSON.parse(body); }
  };
  await bookAppointment(req, res);
  return res;
}

test('booking endpoint validates submissions and sends valid requests through Resend', async (t) => {
  const oldApiKey = process.env.RESEND_API_KEY;
  const oldFrom = process.env.RESEND_FROM_EMAIL;
  const oldFetch = globalThis.fetch;
  t.after(() => {
    if (oldApiKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = oldApiKey;
    if (oldFrom === undefined) delete process.env.RESEND_FROM_EMAIL;
    else process.env.RESEND_FROM_EMAIL = oldFrom;
    globalThis.fetch = oldFetch;
  });

  const methodResponse = await invoke('GET');
  assert.equal(methodResponse.statusCode, 405);

  const invalidDateResponse = await invoke('POST', {
    name: 'A User',
    email: 'user@example.com',
    date: 'not-a-date',
    time: '10:00'
  });
  assert.equal(invalidDateResponse.statusCode, 400);

  delete process.env.RESEND_API_KEY;
  delete process.env.RESEND_FROM_EMAIL;
  const notConfiguredResponse = await invoke('POST', {
    name: 'A User',
    email: 'user@example.com',
    date: nextWeekdayISO(),
    time: '10:00',
    website: 'autofilled.example'
  });
  assert.equal(notConfiguredResponse.statusCode, 503);

  process.env.RESEND_API_KEY = 'test-key';
  process.env.RESEND_FROM_EMAIL = 'Website <verified@example.com>';
  let emailPayload;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    emailPayload = JSON.parse(options.body);
    return { ok: true, status: 200 };
  };

  const successResponse = await invoke('POST', {
    name: '<Visitor>',
    email: 'visitor@example.com',
    date: nextWeekdayISO(),
    time: '11:00',
    note: '<script>hello</script>'
  });
  assert.equal(successResponse.statusCode, 200);
  assert.equal(emailPayload.to[0], 'taseel.work@gmail.com');
  assert.equal(emailPayload.reply_to, 'visitor@example.com');
  assert.match(emailPayload.html, /&lt;Visitor&gt;/);
  assert.doesNotMatch(emailPayload.html, /<script>/);
});
