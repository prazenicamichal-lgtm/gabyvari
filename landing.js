// Behaviour of munkafuzet.html and koszonom.html
{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Before the common start (1 January 2027, 09:00 in Budapest) the pages name the date; afterwards the line stays empty.
  if (Date.now() < Date.parse('2027-01-01T09:00:00+01:00'))
    $$('[data-start]').forEach(e => { e.textContent = e.closest('.hero') ? 'Január 1-jén, reggel 9\u2011kor indulunk.' : 'Január 1-jén, reggel 9-kor érkezik az első levél.'; });

  // Eight candles: one more is lit with every day that scrolls past the middle of the screen
  const sec = $('.days');
  if (sec) {
    const candles = $$('.rack .cdl', sec), days = $$('.list li', sec);
    let waiting = false;
    const light = () => {
      waiting = false;
      const line = innerHeight * .72, n = days.filter(d => d.getBoundingClientRect().top < line).length;
      candles.forEach((c, i) => c.classList.toggle('off', i >= n));
      sec.style.setProperty('--lit', n);
    };
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(light); } }, { passive: true });
    addEventListener('resize', light);
    light();
  }

  const form = $('#kerem');
  if (form) {
    const btn = $('button', form), msg = $('.msg', form);
    const TEXT = {
      name: 'Írd be a keresztneved.',
      email: 'Írj be egy érvényes e-mail-címet, például nev@pelda.hu.',
      service: 'Most nem sikerült a feliratkozás. Próbáld újra pár perc múlva.'
    };
    const mark = (id, bad) => { const f = $('#' + id); f.setAttribute('aria-invalid', bad); $('#e-' + (id === 'firstname' ? 'name' : 'email')).textContent = bad ? TEXT[id === 'firstname' ? 'name' : 'email'] : ''; return !bad; };
    form.noValidate = true;
    ['firstname', 'email'].forEach(id => $('#' + id).addEventListener('input', () => { if ($('#' + id).getAttribute('aria-invalid') === 'true') mark(id, false); }));

    const old = new URLSearchParams(location.search).get('hiba');
    if (old && TEXT[old]) msg.textContent = TEXT[old];

    $$('[data-form]').forEach(a => a.addEventListener('click', () => setTimeout(() => $('#firstname').focus({ preventScroll: true }), 700)));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      msg.textContent = '';
      const name = $('#firstname').value.trim(), mail = $('#email');
      const okName = mark('firstname', !name), okMail = mark('email', !mail.value.trim() || !mail.checkValidity());
      if (!okName || !okMail) { $(okName ? '#email' : '#firstname').focus(); return; }
      btn.disabled = true;
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { accept: 'application/json' }, body: new URLSearchParams(new FormData(form)) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw out.error;
        try { sessionStorage.setItem('gv-name', name); } catch {}
        location.href = 'koszonom.html';
      } catch (err) {
        if (err === 'name') mark('firstname', true);
        else if (err === 'email') mark('email', true);
        else msg.textContent = TEXT.service;
        btn.disabled = false;
      }
    });
    addEventListener('pageshow', () => { btn.disabled = false; });
  }

  const hi = $('[data-name]');
  if (hi) { try { const n = sessionStorage.getItem('gv-name'); if (n) hi.textContent = ', ' + n; } catch {} }

  const share = $('[data-share]');
  if (share) share.addEventListener('click', async () => {
    const url = new URL('munkafuzet.html', location.href).href.replace(/\.html$/, ''), note = $('[data-share-note]');
    try {
      if (navigator.share) await navigator.share({ title: 'Csodateremtő munkafüzet', url });
      else { await navigator.clipboard.writeText(url); note.textContent = 'A link a vágólapon van.'; }
    } catch (e) { if (e.name !== 'AbortError') note.textContent = url; }
  });
}
