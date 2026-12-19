(function () {
  document.documentElement.classList.add('js');
  var header = document.querySelector('.header');
  var nav = document.getElementById('nav');
  var burger = document.getElementById('burger');

  function closeNav() {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    if (open) {
      nav.style.setProperty('--nav-top', header.getBoundingClientRect().bottom + 'px');
      nav.classList.add('open');
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Close menu');
    } else { closeNav(); }
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeNav(); });
  window.addEventListener('scroll', function () { if (nav.classList.contains('open')) closeNav(); }, { passive: true });

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // photo viewer
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  document.querySelectorAll('.shot[data-full]').forEach(function (b) {
    b.addEventListener('click', function () {
      lbImg.src = b.dataset.full;
      lbImg.alt = b.querySelector('img').alt;
      lbCap.textContent = b.dataset.cap || '';
      if (lb.showModal) lb.showModal();
    });
  });
  document.getElementById('lb-x').addEventListener('click', function () { lb.close(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });

  // FAQ: one open at a time
  var faqs = document.querySelectorAll('.faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  // sample form
  var form = document.getElementById('form');
  var status = document.getElementById('form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    ['f-name', 'f-phone'].forEach(function (id) {
      var el = document.getElementById(id);
      var ok = el.value.trim().length > 1;
      el.classList.toggle('bad', !ok);
      if (!ok) bad.push(el);
    });
    var em = document.getElementById('f-email');
    var emOk = !em.value || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value);
    em.classList.toggle('bad', !emOk);
    if (!emOk) bad.push(em);
    if (bad.length) {
      status.className = 'form__status err';
      status.textContent = 'Please add your name and phone number, and check the email address.';
      bad[0].focus();
      return;
    }
    status.className = 'form__status ok';
    status.textContent = 'This is a sample form, so nothing was sent. To reach Young\'s now, call (732) 577-0770 or email youngswaterandsewer@gmail.com.';
  });
})();
