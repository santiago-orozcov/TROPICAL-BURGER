/**
 * MENU MODULE
 * Renderiza el menú dinámicamente desde data/menu.js
 * Para agregar productos: edita solo src/data/menu.js
 */

import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menu.js';
import { CONTACT } from '../data/promos.js';

export function initMenu() {
  const container = document.getElementById('menuContainer');
  if (!container) return;

  renderTabs(container);
  renderCategories(container);
  setupModal();
}

// ── TABS ─────────────────────────────────────────────────
function renderTabs(container) {
  const tabsEl = container.querySelector('.menu-tabs');
  if (!tabsEl) return;

  const categories = Object.keys(MENU_CATEGORIES);
  tabsEl.innerHTML = categories.map((key, i) => `
    <button class="menu-tab ${i === 0 ? 'active' : ''}" data-tab="${key}">
      ${MENU_CATEGORIES[key]}
    </button>
  `).join('');

  tabsEl.addEventListener('click', e => {
    const tab = e.target.closest('.menu-tab');
    if (!tab) return;

    tabsEl.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    showCategory(container, tab.dataset.tab);
  });
}

function showCategory(container, key) {
  container.querySelectorAll('.menu-category').forEach(cat => {
    cat.classList.toggle('visible', cat.dataset.category === key);
  });
}

// ── CATEGORIES ───────────────────────────────────────────
function renderCategories(container) {
  const body = container.querySelector('.menu-body');
  if (!body) return;

  const categories = Object.keys(MENU_CATEGORIES);

  body.innerHTML = categories.map((key, catIdx) => {
    const items = MENU_ITEMS.filter(item => item.category === key);
    return `
      <div class="menu-category ${catIdx === 0 ? 'visible' : ''}" data-category="${key}">
        <div class="menu-category-label">
          <span>${MENU_CATEGORIES[key]}</span>
        </div>
        ${key === 'extras' ? renderExtras(items) : renderCards(items, key)}
      </div>
    `;
  }).join('');

  // Click en cards
  body.addEventListener('click', e => {
    const card = e.target.closest('.menu-card[data-id]');
    if (card) openModal(card.dataset.id);
  });
}

// ── CARDS ─────────────────────────────────────────────────
function renderCards(items, category) {
  const isFeatured = category === 'hamburguesas';
  return `
    <div class="menu-grid ${isFeatured ? 'menu-grid--featured' : ''}">
      ${items.map(item => cardHTML(item)).join('')}
    </div>
  `;
}

function cardHTML(item) {
  const price = item.priceLabel || `$${item.price.toFixed(2)}`;
  const img = item.image
    ? `<img src="${item.image}" alt="${item.name}" loading="lazy">`
    : `<div class="menu-card-image-placeholder">🍔</div>`;

  return `
    <div class="menu-card" data-id="${item.id}" role="button" tabindex="0"
         aria-label="Ver detalles de ${item.name}">
      <div class="menu-card-image">${img}</div>
      <div class="menu-card-body">
        <div>
          <div class="menu-card-top">
            <h3 class="menu-card-name">${item.name}</h3>
            ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
          </div>
          <p class="menu-card-desc">${item.description}</p>
        </div>
        <div class="menu-card-footer">
          <span class="menu-card-price">${price}</span>
          <span class="menu-card-cta">Ver más →</span>
        </div>
      </div>
    </div>
  `;
}

// ── EXTRAS ───────────────────────────────────────────────
function renderExtras(items) {
  return `
    <div class="extras-grid">
      ${items.map(item => `
        <div class="extra-card">
          <span class="extra-card-name">${item.name}</span>
          <span class="extra-card-price">${item.priceLabel || `$${item.price.toFixed(2)}`}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// ── MODAL ─────────────────────────────────────────────────
function setupModal() {
  const overlay = document.getElementById('menuModal');
  if (!overlay) return;

  overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.closest('.modal-close')) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(id) {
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

  // Populate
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

  if (item.ingredients.length > 0) {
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

function closeModal() {
  document.getElementById('menuModal')?.classList.remove('open');
  document.body.style.overflow = '';
  
  // Mostrar navbar
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.remove('hidden');
}
