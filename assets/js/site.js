/* Atessa — shared script */

/* ---- Newsletter -------------------------------------------------------
   GitHub Pages cannot store emails itself, so the form posts to an outside
   newsletter service. Paste that service's form-action URL here once it is
   chosen (e.g. Buttondown, MailerLite, Brevo). While it is empty the form
   only shows a "not connected yet" message and sends nothing anywhere. */
const NEWSLETTER_ACTION = "";

(function () {
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.2 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  const fa = document.documentElement.lang === 'fa';
  document.querySelectorAll('form[data-newsletter]').forEach(form => {
    const msg = form.parentElement.querySelector('.nl-msg');
    if (NEWSLETTER_ACTION) {
      form.action = NEWSLETTER_ACTION;
      form.addEventListener('submit', () => {
        if (msg) msg.textContent = fa ? 'سپاس! لطفاً صندوق ایمیلتان را برای تأیید عضویت ببینید.'
                                      : 'Thank you! Please check your inbox to confirm.';
      });
    } else {
      form.addEventListener('submit', e => {
        e.preventDefault();
        if (msg) msg.textContent = fa ? 'این فرم در نسخهٔ پیش‌نویس هنوز به سرویس خبرنامه وصل نشده است.'
                                      : 'In this draft the form is not yet connected to a newsletter service.';
      });
    }
  });
})();
