/**
 * NAVBAR MODULE
 * Maneja: scroll behavior, active links, menú móvil
 */

export function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const menu     = document.getElementById('navMenu');
  const links    = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveLink();
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function highlightActiveLink() {
    let currentId = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) currentId = section.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  toggle?.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle?.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}
