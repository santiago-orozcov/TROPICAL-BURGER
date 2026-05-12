/**
 * CONTACT MODULE
 * Renderiza los links de redes sociales desde data/promos.js
 */

import { CONTACT } from '../data/promos.js';

export function initContact() {
  const cards = document.querySelectorAll('.social-card[data-network]');

  cards.forEach(card => {
    const network = card.dataset.network;
    let href = '#';

    switch (network) {
      case 'whatsapp':
        href = `https://wa.me/${CONTACT.whatsapp}?text=${CONTACT.whatsappMsg}`;
        break;
      case 'instagram':
        href = CONTACT.instagram;
        break;
      case 'facebook':
        href = CONTACT.facebook;
        break;
      case 'tiktok':
        href = CONTACT.tiktok;
        break;
    }

    card.href = href;
    if (network !== 'whatsapp') {
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    }
  });

  // WhatsApp float button
  const waFloat = document.getElementById('waFloat');
  if (waFloat) {
    waFloat.href = `https://wa.me/${CONTACT.whatsapp}?text=${CONTACT.whatsappMsg}`;
  }
}

/**
 * REVEAL MODULE
 * Intersection Observer para animaciones al hacer scroll
 */
export function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay para múltiples elementos visibles al mismo tiempo
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
  });

  // Observar todos los elementos con clase reveal
  const refreshReveal = () => {
    document.querySelectorAll('.reveal:not(.visible)').forEach((el, i) => {
      // Agregar stagger automático a elementos en el mismo contenedor
      const siblings = el.parentElement?.querySelectorAll('.reveal');
      if (siblings) {
        siblings.forEach((sib, idx) => {
          if (!sib.dataset.delay) sib.dataset.delay = idx * 80;
        });
      }
      observer.observe(el);
    });
  };

  // Llamar inicialmente y luego de renders dinámicos
  refreshReveal();

  // Re-observar cuando el DOM cambia (para elementos renderizados dinámicamente)
  const mutationObserver = new MutationObserver(refreshReveal);
  mutationObserver.observe(document.body, { childList: true, subtree: true });
}
