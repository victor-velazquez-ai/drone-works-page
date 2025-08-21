// Real Drone Works — scripts (white/blue theme)
(function(){
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav
  const burger = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (burger && links){
    burger.addEventListener('click', () => links.classList.toggle('show'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> links.classList.remove('show')));
  }

  // Reveal on scroll
  const ell = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, {threshold: 0.12});
  ell.forEach(el => io.observe(el));

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
    });
  });

  // Contact form (Formspree fallback)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form){
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending...';
      try{
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
        if (res.ok){
          status.textContent = 'Thanks! We will contact you shortly.';
          form.reset();
        } else {
          status.textContent = 'Submission failed. You can email us at hello@realdroneworks.com';
        }
      } catch(err){
        status.textContent = 'Network error. Please email hello@realdroneworks.com';
      }
    });
  }
})();