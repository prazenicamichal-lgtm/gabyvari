// Receives the sign-up form of munkafuzet.html and the book list form of index.html, and adds the person to Brevo.
// Settings live in Netlify (Project configuration > Environment variables), never in this public repository:
//   BREVO_API_KEY       API key from Brevo (Settings > SMTP & API > API keys)
//   BREVO_LIST_ID       number of the list that starts the eight-day email series
//   BREVO_NEWS_LIST_ID  number of the list for people who also ticked the newsletter box
// Book list form (hidden field list=book): Brevo lists by language. Never the list that starts the eight-day series.
const BOOK = { en: 7, hu: 8 };
// Workbook form: double opt-in. Brevo sends this template first and adds the person to the lists only after the click
// in it, then opens CONFIRMED. The number is the template in Brevo (Templates), not a secret.
const CONFIRM_TEMPLATE = 16;
const CONFIRMED = 'https://gabyvari.com/megerositve';
const THANKS = '/koszonom.html';
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

export default async (req) => {
  const wantsJson = (req.headers.get('accept') || '').includes('application/json');
  let book = false;
  const done = (status, error) => {
    if (wantsJson) return Response.json(error ? { ok: false, error } : { ok: true }, { status });
    if (book) return new Response(null, { status: 303, headers: { location: '/#book' } });
    if (!error) return new Response(null, { status: 303, headers: { location: THANKS } });
    return new Response(null, { status: 303, headers: { location: '/munkafuzet.html?hiba=' + error + '#kerem' } });
  };

  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });

  const form = new URLSearchParams(await req.text());
  book = form.get('list') === 'book';
  if (form.get('website')) return done(200); // hidden field: only bots fill it in

  const name = (form.get('firstname') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const email = (form.get('email') || '').trim().toLowerCase();
  if ((!name && !book) || /[<>{}\[\]]|https?:|www\./i.test(name)) return done(400, 'name');
  if (email.length > 254 || !EMAIL.test(email)) return done(400, 'email');

  const key = process.env.BREVO_API_KEY;
  const list = Number(process.env.BREVO_LIST_ID);
  const news = Number(process.env.BREVO_NEWS_LIST_ID);
  const wantsNews = form.get('news') === 'yes';
  if (!key || (!book && (!list || (wantsNews && !news)))) {
    console.error('Sign-up refused: a BREVO_ variable is missing in Netlify.');
    return done(503, 'service');
  }

  const contact = book
    ? { email, listIds: [form.get('lang') === 'hu' ? BOOK.hu : BOOK.en], updateEnabled: true }
    : { email, attributes: { FIRSTNAME: name }, includeListIds: wantsNews ? [list, news] : [list], templateId: CONFIRM_TEMPLATE, redirectionUrl: CONFIRMED };

  try {
    const res = await fetch('https://api.brevo.com/v3/contacts' + (book ? '' : '/doubleOptinConfirmation'), {
      method: 'POST',
      headers: { 'api-key': key, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(contact),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return done(200);
    const out = await res.json().catch(() => ({})); // 400 'An active DOI template does not exist': CONFIRM_TEMPLATE is missing or switched off in Brevo
    console.error('Brevo answered', res.status, out.code || '', String(out.message || '').replaceAll(email, '(email)'));
    return done(502, 'service');
  } catch (e) {
    console.error('Brevo could not be reached:', e.name);
    return done(502, 'service');
  }
};
