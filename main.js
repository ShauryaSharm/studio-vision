// ── SPLASH OVERLAY ──────────────────────────────────────
// Shows once per browser session. Wrapped in try/catch so
// any sessionStorage or other error can never block the page.
(function () {
  var splash = document.getElementById('splash-overlay');
  if (!splash) return;

  function removeSplash() {
    if (!splash) return;
    splash.style.transition = 'opacity 0.7s ease';
    splash.style.opacity = '0';
    splash.style.pointerEvents = 'none';
    document.body.style.overflow = '';
    setTimeout(function () {
      if (splash && splash.parentNode) {
        splash.parentNode.removeChild(splash);
      }
      splash = null;
    }, 750);
  }

  try {
    if (sessionStorage.getItem('splashSeen')) {
      splash.parentNode.removeChild(splash);
      splash = null;
      return;
    }
    sessionStorage.setItem('splashSeen', '1');
  } catch (e) {
    // sessionStorage blocked (file:// or privacy mode) — play anyway
  }

  document.body.style.overflow = 'hidden';
  setTimeout(removeSplash, 2650);

  // Failsafe: no matter what, remove after 5s
  setTimeout(function () {
    if (splash && splash.parentNode) {
      splash.parentNode.removeChild(splash);
      document.body.style.overflow = '';
    }
  }, 5000);
})();

// Header scroll effect
const header = document.getElementById('site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const navUl  = document.querySelector('nav ul');
if (toggle && navUl) {
  toggle.addEventListener('click', () => {
    const open = !navUl.classList.contains('open');
    navUl.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Close on nav link click
  navUl.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navUl.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!e.target.closest('nav') && !e.target.closest('.nav-toggle')) {
      navUl.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      navUl.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// Fade-up scroll animation (skipped for prefers-reduced-motion)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fadeEls = document.querySelectorAll('.fade-up');

if (reduceMotion) {
  fadeEls.forEach(el => el.classList.add('visible'));
} else {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  fadeEls.forEach(el => obs.observe(el));
}

// ── POLISH PASS ─────────────────────────────────────────
// Scroll progress bar + back-to-top button (injected — no HTML edits needed)
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
document.body.appendChild(progressBar);

const toTop = document.createElement('button');
toTop.id = 'to-top';
toTop.innerHTML = '&#8593;';
toTop.setAttribute('aria-label', 'Back to top');
document.body.appendChild(toTop);
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  toTop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });

// Stats count up from 0 when scrolled into view (e.g. "25+" → counts to 25, keeps the "+")
document.querySelectorAll('.stat-num').forEach(el => {
  const m = el.textContent.match(/^(\d+)(.*)$/);
  if (!m || reduceMotion) return;
  const target = Number(m[1]), suffix = m[2];
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1400;
    (function tick(t) {
      const k = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + suffix; // ease-out
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: 0.5 });
  io.observe(el);
});

// Gold dividers grow in when scrolled into view
if (!reduceMotion) {
  document.querySelectorAll('.divider').forEach(el => {
    el.style.width = '0';
    el.style.transition = 'width 0.9s ease 0.2s';
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { el.style.width = '48px'; io.disconnect(); }
    }), { threshold: 0.5 });
    io.observe(el);
  });
}
