// Emails listening-session requests through Resend.
// Settings (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  key from resend.com
//   SESSION_TO      address that receives the requests
//   SESSION_FROM    optional sender on a domain verified in Resend
const PLACES = ['Pür Cunda', 'Moonveil Studios', 'A dealer near me'];
const line = (v, max) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

module.exports = async (req, res) => {
  const { RESEND_API_KEY: key, SESSION_TO: to, SESSION_FROM: from } = process.env;
  const ready = Boolean(key && to);
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.status(200).json({ ready });
  if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'method' }); }
  if (!ready) return res.status(503).json({ error: 'not_configured' });

  let origin = '';
  try { origin = new URL(req.headers.origin).host; } catch {}
  if (origin !== req.headers.host) return res.status(403).json({ error: 'origin' });

  let body;
  try { body = req.body; } catch {}
  if (!body || typeof body !== 'object') return res.status(400).json({ error: 'body' });
  if (body.website) return res.status(200).json({ ok: true }); // hidden field: only bots fill it

  const name = line(body.name, 100), email = line(body.email, 200), place = line(body.place, 40);
  const message = String(body.message ?? '').trim().slice(0, 2000);
  if (!name || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || !PLACES.includes(place)) return res.status(400).json({ error: 'fields' });

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: from || 'Telegrapher website <onboarding@resend.dev>',
        to: [to],
        reply_to: email,
        subject: `Listening session request: ${place}`,
        text: `Name: ${name}\nEmail: ${email}\nWhere: ${place}\n\n${message || '(no message)'}\n`
      })
    });
    if (!r.ok) { console.error('Resend refused the email', r.status, await r.text()); return res.status(502).json({ error: 'send' }); }
    return res.status(200).json({ ok: true });
  } catch (e) { console.error('Could not reach Resend', e.message); return res.status(502).json({ error: 'send' }); }
};
