/**
 * PROMOS MODULE
 * Renderiza las promociones desde data/promos.js
 * Para cambiar promos: edita solo src/data/promos.js
 */

import { PROMOS, SCHEDULE, CONTACT } from '../data/promos.js';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menu.js';

export function initPromos() {
  renderPromos();
  renderSchedule();
  setupPromoModals();
}

// ── PROMOS ───────────────────────────────────────────────
function renderPromos() {
  const grid = document.getElementById('promosGrid');
  if (!grid) return;

  const activePromos = PROMOS.filter(p => p.active);

  if (activePromos.length === 0) {
    grid.innerHTML = `<p class="promos-empty">Pronto nuevas promociones ✦</p>`;
    return;
  }

  grid.innerHTML = activePromos.map(promo => {
    const promoHTML = `
      <div class="promo-card reveal" data-theme="${promo.theme}" ${promo.menuItemId ? `data-menu-item="${promo.menuItemId}"` : ''}>
        <span class="promo-badge">${promo.badge}</span>
        <h3 class="promo-title">${promo.title}</h3>
        <p class="promo-subtitle">${promo.subtitle}</p>
        <div>
          <span class="promo-highlight">${promo.highlight}</span>
        </div>
        ${/* promo.hasViewMore ? `<button class="promo-view-more" data-menu-item="${promo.menuItemId}">Ver más ✦</button>` : */ ''}
        <p class="promo-valid">${promo.validUntil}</p>
        <a href="${promo.ctaLink}" class="promo-cta" target="_blank" rel="noopener noreferrer">
          <span>${promo.cta}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </a>
        <span class="promo-emoji" aria-hidden="true">${promo.emoji}</span>
      </div>
    `;
    return promoHTML;
  }).join('');
}

// ── SETUP PROMO MODALS ─────────────────────────────────
function setupPromoModals() {
  const grid = document.getElementById('promosGrid');
  if (!grid) return;

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.promo-view-more');
    if (btn) {
      const menuItemId = btn.dataset.menuItem;
      if (menuItemId) {
        openPromoModal(menuItemId);
      }
    }
  });
}

function openPromoModal(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  if (!item) return;

  const overlay  = document.getElementById('menuModal');
  const img      = document.getElementById('modalImg');
  const cat      = document.getElementById('modalCat');
  const title    = document.getElementById('modalTitle');
  const price    = document.getElementById('modalPrice');
  const desc     = document.getElementById('modalDesc');
  const ingList  = document.getElementById('modalIngredients');
  const ingTitle = document.getElementById('modalIngredientsTitle');
  const orderBtn = document.getElementById('modalOrderBtn');

  if (!overlay) return;

  if (item.image) {
    img.src = item.image;
    img.alt = item.name;
    img.style.display = 'block';
    img.parentElement.querySelector('.modal-img-placeholder').style.display = 'none';
  } else {
    img.style.display = 'none';
    img.parentElement.querySelector('.modal-img-placeholder').style.display = 'flex';
  }

  cat.textContent   = MENU_CATEGORIES[item.category] || item.category;
  title.textContent = item.name;
  price.textContent = item.priceLabel || `$${item.price.toFixed(2)}`;
  desc.textContent  = item.description;

  if (item.ingredients && item.ingredients.length > 0) {
    ingTitle.style.display = 'block';
    ingList.innerHTML = item.ingredients
      .map(ing => `<li class="modal-ingredient">${ing}</li>`)
      .join('');
  } else {
    ingTitle.style.display = 'none';
    ingList.innerHTML = '';
  }

  const waMsg = encodeURIComponent(`Hola, quiero pedir: ${item.name} 🍔`);
  orderBtn.href = `https://wa.me/${CONTACT.whatsapp}?text=${waMsg}`;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  // Ocultar navbar
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.add('hidden');
}

// ── SCHEDULE ─────────────────────────────────────────────
function renderSchedule() {
  const tableEl = document.getElementById('scheduleTable');
  if (!tableEl) return;

  tableEl.innerHTML = SCHEDULE.map(row => `
    <div class="schedule-row">
      <span class="schedule-day">${row.day}</span>
      <span class="schedule-time">${row.open} — ${row.close}</span>
      ${row.promo ? `<span class="schedule-promo-tag">${row.promo}</span>` : ''}
    </div>
  `).join('');

  // WhatsApp button
  const waBtn = document.getElementById('scheduleWaBtn');
  if (waBtn) {
    waBtn.href = `https://wa.me/${CONTACT.whatsapp}?text=${CONTACT.whatsappMsg}`;
  }

  const phone = document.getElementById('schedulePhone');
  if (phone) phone.textContent = CONTACT.phone;
}
