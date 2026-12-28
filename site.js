// Reviso lightweight UI polish: frosted header elevation, reading progress, mobile nav
(function () {
  const header = document.querySelector('header');
  const onScroll = () => {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle('scrolled', y > 12);
    const bar = document.getElementById('readProgress');
    if (bar) {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = max > 0 ? Math.min(100, (y / max) * 100) + '%' : '0%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Inject crisp iOS reading progress bar on article/blog pages
  if (document.querySelector('.article-card') && !document.getElementById('readProgress')) {
    const bar = document.createElement('div');
    bar.id = 'readProgress';
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.prepend(bar);
  }

  // Inject mobile menu toggle automatically from existing .nav-links
  const nav = header && header.querySelector('nav');
  const links = nav && nav.querySelector('.nav-links');
  if (nav && links && !nav.querySelector('.menu-btn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'menu-btn';
    btn.setAttribute('aria-label', 'Toggle menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>';
    nav.appendChild(btn);

    const drawer = document.createElement('div');
    drawer.className = 'mobile-nav';
    drawer.innerHTML = links.innerHTML;
    header.appendChild(drawer);

    btn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      })
    );
  }
})();
