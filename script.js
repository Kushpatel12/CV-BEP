document.addEventListener('DOMContentLoaded', function () {
  // mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  toggle && toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.classList.toggle('open');
  });

  // close mobile nav on link click
  document.querySelectorAll('.site-nav a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
  }));

  // set year
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(y);

  // reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  reveals.forEach(r => obs.observe(r));

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });

  // theme switching
  const themeButtons = document.querySelectorAll('.theme-btn');
  const htmlEl = document.documentElement;
  const THEME_KEY = 'ks_theme_v1';

  function applyTheme(theme){
    htmlEl.setAttribute('data-theme', theme);
    try{ localStorage.setItem(THEME_KEY, theme); }catch(e){}
  }

  // init theme from localStorage
  const saved = (function(){ try{return localStorage.getItem(THEME_KEY)}catch(e){return null}})();
  if(saved) applyTheme(saved);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.getAttribute('data-theme');
      if(t) applyTheme(t);
    });
  });
});
