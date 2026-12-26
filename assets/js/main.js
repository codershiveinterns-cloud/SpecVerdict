/* SpecVerdict — Interactive Filters, FAQ & Cookie Consent */
(function () {
  'use strict';
  const STORAGE_KEY = 'specverdict_cookie_consent';

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  const header = document.querySelector('.site-header');
  if (header) {
    const sync = function () { header.classList.toggle('is-scrolled', window.scrollY > 18); };
    window.addEventListener('scroll', sync, { passive: true }); sync();
  }

  document.querySelectorAll('.affiliate-wrap').forEach(function (wrap) {
    const trigger = wrap.querySelector('.affiliate-trigger'); if (!trigger) return;
    const setOpen = function (s) { trigger.setAttribute('aria-expanded', s ? 'true' : 'false'); wrap.classList.toggle('is-open', s); };
    wrap.addEventListener('pointerenter', function () { wrap.classList.remove('is-dismissed'); trigger.setAttribute('aria-expanded', 'true'); });
    wrap.addEventListener('pointerleave', function () { wrap.classList.remove('is-dismissed'); if (!wrap.matches(':focus-within')) setOpen(false); });
    wrap.addEventListener('focusin', function () { wrap.classList.remove('is-dismissed'); trigger.setAttribute('aria-expanded', 'true'); });
    wrap.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) { wrap.classList.remove('is-dismissed'); setOpen(false); } });
    trigger.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); wrap.classList.remove('is-dismissed'); setOpen(!wrap.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { wrap.classList.add('is-dismissed'); setOpen(false); } });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) setOpen(false); });
  });

  const menuBtn = document.querySelector('[data-drawer-open]');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.querySelector('[data-drawer-close]');
  if (menuBtn && drawer && backdrop) {
    const open = function () { drawer.classList.add('is-open'); backdrop.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); menuBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
    const close = function () { drawer.classList.remove('is-open'); backdrop.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); menuBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
    menuBtn.addEventListener('click', open); if (closeBtn) closeBtn.addEventListener('click', close); backdrop.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('is-open')) close(); });
  }

  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const items = Array.from(document.querySelectorAll('[data-category]'));
  const countEl = document.querySelector('[data-filter-count]');
  if (filterBtns.length && items.length) {
    const apply = function (cat) {
      let visible = 0;
      items.forEach(function (it) { const ok = cat === 'all' || it.getAttribute('data-category') === cat; it.hidden = !ok; if (ok) visible += 1; });
      filterBtns.forEach(function (b) { const on = b.getAttribute('data-filter') === cat; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      if (countEl) countEl.textContent = 'Showing ' + visible + ' item' + (visible === 1 ? '' : 's');
    };
    filterBtns.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); }); });
    apply('all');
  }

  const faqBtn = document.querySelector('[data-faq-toggle-all]');
  if (faqBtn) {
    const ds = Array.from(document.querySelectorAll('.faq-item'));
    const sync = function () { const all = ds.length > 0 && ds.every(function (d) { return d.open; }); faqBtn.textContent = all ? 'Collapse All Answers' : 'Expand All Answers'; faqBtn.setAttribute('aria-expanded', all ? 'true' : 'false'); };
    faqBtn.addEventListener('click', function () { const o = ds.some(function (d) { return !d.open; }); ds.forEach(function (d) { d.open = o; }); sync(); });
    ds.forEach(function (d) { d.addEventListener('toggle', sync); }); sync();
  }

  const form = document.getElementById('contact-form');
  if (form) {
    const status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]') || {}).value || '';
      const email = (form.querySelector('[name="email"]') || {}).value || '';
      const msg = (form.querySelector('[name="message"]') || {}).value || '';
      if (!name.trim() || !email.includes('@') || !msg.trim()) {
        status.hidden = false; status.className = 'form-status is-error'; status.textContent = 'Please enter your name, a valid email address, and request details.'; return;
      }
      status.hidden = false; status.className = 'form-status is-success'; status.textContent = 'Thank you, ' + name.trim() + '. Your software review request has been logged locally for preview.';
      form.reset();
    });
  }

  const popup = document.createElement('div');
  popup.id = 'cookie-popup'; popup.className = 'cookie-popup';
  popup.setAttribute('role', 'dialog'); popup.setAttribute('aria-label', 'Cookie consent preferences');
  popup.innerHTML =
    '<div class="cookie-popup-inner">' +
      '<div class="cookie-popup-copy"><div class="cookie-popup-title">Cookie preferences</div><p>SpecVerdict uses essential browser storage to remember your settings while you read reviews. Read our <a href="cookies-policy.html">Cookies Policy</a>.</p></div>' +
      '<div class="cookie-popup-actions"><button type="button" class="btn btn-ghost-dark btn-sm" data-cookie-choice="essential">Essential Only</button><button type="button" class="btn btn-primary btn-sm" data-cookie-choice="accepted">Accept All</button></div>' +
    '</div>';
  document.body.appendChild(popup);
  popup.querySelectorAll('[data-cookie-choice]').forEach(function (b) {
    b.addEventListener('click', function () { try { localStorage.setItem(STORAGE_KEY, b.getAttribute('data-cookie-choice')); } catch (err) {} popup.classList.remove('is-visible'); });
  });
  let saved = null; try { saved = localStorage.getItem(STORAGE_KEY); } catch (err) {}
  if (!saved) popup.classList.add('is-visible');
  document.querySelectorAll('[data-open-cookies]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); popup.classList.add('is-visible'); }); });
})();
