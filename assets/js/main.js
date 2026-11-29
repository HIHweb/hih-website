var WEB3FORMS_KEY = '5e8d3fa5-4854-4d6f-8d77-8502e935479d';

// ---------- Mobile menu ----------
(function () {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu when a link is tapped (mobile)
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();

// ---------- Animated counters (hero stat + impact stats) ----------
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count')) || 0;
    const suffix = el.getAttribute('data-suffix') || '';

    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString() + suffix;
      return;
    }

    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(function (el) { observer.observe(el); });
})();

// ---------- Forms (Web3Forms) ----------
(function () {
  function wire(form, note, okMsg, subject) {
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var trap = form.querySelector('[name="bot-field"]');
      if (trap && trap.value) return;
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      if (note) note.textContent = 'Sending...';
      var data = new FormData(form);
      data.delete('form-name');
      data.delete('bot-field');
      data.append('access_key', WEB3FORMS_KEY);
      if (!data.get('subject')) data.set('subject', subject);
      data.set('from_name', 'Holistic Impact Hub Website');
      fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res.success) throw new Error('fail');
          if (note) note.textContent = okMsg;
          form.reset();
        })
        .catch(function () {
          if (note) note.textContent = 'Sorry, that could not be sent. Please email info@holisticimpacthub.org.';
        })
        .then(function () { if (btn) btn.disabled = false; });
    });
  }
  var cf = document.getElementById('contactForm');
  wire(cf, cf && cf.querySelector('.form-note'), 'Thank you. Your message has been sent and we will reply soon.', 'New message from the website contact form');
  wire(document.getElementById('newsletterForm'), document.getElementById('newsletterNote'), 'Thank you for subscribing.', 'New newsletter subscriber');
})();

// ---------- Footer year ----------
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
