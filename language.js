'use strict';
(() => {
  const storageKey = 'thanhtrungportfolio.language';
  const current = new URL(location.href);
  const requested = current.searchParams.get('lang');
  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const initial = ['en', 'vi'].includes(requested) ? requested : saved === 'vi' ? 'vi' : 'en';

  const picker = document.createElement('div');
  picker.className = 'language';
  picker.setAttribute('role','group');
  picker.setAttribute('aria-label','Language');
  picker.innerHTML = '<button type="button" lang="en" data-lang="en" aria-label="English">EN</button><span aria-hidden="true">/</span><button type="button" lang="vi" data-lang="vi" aria-label="Tiếng Việt">VI</button>';
  const contact = document.querySelector('.site-header .nav-contact');
  if (contact) contact.before(picker);
  else document.querySelector('.topbar').append(picker);

  // Store references once, after the case study has rendered. Only change text
  // and attributes, so that videos, galleries and open spreads retain state.
  const bindings = [];
  const lookup = text => Object.hasOwn(vietnamese,text) ? vietnamese[text] : text;
  const prefix = 'Open full-size image: ';
  function bind(node, attr) {
    const value = attr ? node.getAttribute(attr) : node.nodeValue;
    if (!value) return;
    const key = value.trim();
    const vi = key.startsWith(prefix) ? 'Xem ảnh gốc. ' + lookup(key.slice(prefix.length)) : lookup(key);
    if (key === vi) return;
    const translated = value.replace(key, () => vi);
    bindings.push(lang => {
      const next = lang === 'vi' ? translated : value;
      if (attr) node.setAttribute(attr, next);
      else node.nodeValue = next;
    });
  }
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (!n.parentElement.closest('script,style,.pack-controls [aria-live]')) bind(n);
  }
  bind(document.querySelector('title').firstChild);
  document.querySelectorAll('[aria-label]').forEach(node => bind(node,'aria-label'));
  document.querySelectorAll('img[alt]:not(.pack-photo img)').forEach(node => bind(node,'alt'));
  document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]').forEach(node => bind(node,'content'));
  const links = Array.from(document.links).filter(a => {
    const ref = a.getAttribute('href');
    return ref && !ref.startsWith('#') && a.origin === location.origin &&
      (a.pathname.endsWith('/') || a.pathname.endsWith('.html'));
  });
  function apply(lang, explicit) {
    const anchor = explicit && scrollY > 80 && document.elementFromPoint(innerWidth/2,innerHeight/3);
    const top = anchor && anchor.getBoundingClientRect().top;
    document.documentElement.lang = lang;
    for (const update of bindings) update(lang);
    picker.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    links.forEach(a => {
      const url = new URL(a.href);
      url.searchParams.set('lang', lang);
      a.href = url.href;
    });
    const cv = document.querySelector('[data-cv]');
    if (cv) cv.href = cv.dataset[lang];
    if (explicit) {
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(history.state,'',url);
    }
    try { localStorage.setItem(storageKey,lang); } catch {}
    document.dispatchEvent(new CustomEvent('portfoliolanguage', {detail:lang}));
    if (anchor) window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'});
  }
  picker.addEventListener('click', e => {
    const lang = e.target.closest('[data-lang]')?.dataset.lang;
    if (lang) apply(lang,true);
  });
  apply(initial, false);
})();
