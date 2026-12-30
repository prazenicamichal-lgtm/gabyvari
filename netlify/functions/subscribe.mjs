// Receives the sign-up form of munkafuzet.html and adds the person to Brevo.
// Settings live in Netlify (Project configuration > Environment variables), never in this public repository:
//   BREVO_API_KEY       API key from Brevo (Settings > SMTP & API > API keys)
//   BREVO_LIST_ID       number of the list that starts the eight-day email series
//   BREVO_NEWS_LIST_ID  number of the list for people who also ticked the newsletter box
const THANKS = '/koszonom.html';
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

export default async (req) => {
  const wantsJson = (req.headers.get('accept') || '').includes('application/json');
  const done = (status, error) => {
    if (wantsJson) return Response.json(error ? { ok: false, error } : { ok: true }, { status });
    if (!error) return new Response(null, { status: 303, headers: { location: THANKS } });
    return new Response(null, { status: 303, headers: { location: '/munkafuzet.html?hiba=' + error + '#kerem' } });
  };

  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });

  const form = new URLSearchParams(await req.text());
  if (form.get('website')) return done(200); // hidden field: only bots fill it in

  const name = (form.get('firstname') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const email = (form.get('email') || '').trim().toLowerCase();
  if (!name || /[<>{}\[\]]|https?:|www\./i.test(name)) return done(400, 'name');
  if (email.length > 254 || !EMAIL.test(email)) return done(400, 'email');

  const key = process.env.BREVO_API_KEY;
  const list = Number(process.env.BREVO_LIST_ID);
  const news = Number(process.env.BREVO_NEWS_LIST_ID);
  const wantsNews = form.get('news') === 'yes';
  if (!key || !list || (wantsNews && !news)) {
    console.error('Sign-up refused: a BREVO_ variable is missing in Netlify.');
    return done(503, 'service');
  }

  try {
    const res = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ email, attributes: { FIRSTNAME: name }, listIds: wantsNews ? [list, news] : [list], updateEnabled: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return done(200);
    console.error('Brevo answered', res.status, (await res.json().catch(() => ({}))).code || '');
    return done(502, 'service');
  } catch (e) {
    console.error('Brevo could not be reached:', e.name);
    return done(502, 'service');
  }
};
