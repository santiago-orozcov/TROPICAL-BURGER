/**
 * GALLERY MODULE
 * Galería filtrable con categorías correctas y cuadrícula simétrica
 */

import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menu.js';

// Solo items con imagen
const GALLERY_ITEMS = MENU_ITEMS.filter(item => item.image);

// Etiquetas de filtro para la galería (puedes añadir más categorías aquí)
const FILTER_LABELS = {
  all:          'Todos',
  hamburguesas: 'Hamburguesas',
  combos:       'Combos',
  extras:       'Extras & Bebidas',
};

export function initGallery() {
  renderFilters();
  renderGallery('all');
  setupModalClose();
}

// ── FILTERS ───────────────────────────────────────────────
function renderFilters() {
  const filtersEl = document.getElementById('galleryFilters');
  if (!filtersEl) return;

  // Solo mostrar filtros de categorías que tengan imágenes
  const availableCategories = ['all', ...Object.keys(MENU_CATEGORIES).filter(key =>
    GALLERY_ITEMS.some(item => item.category === key)
  )];

  filtersEl.innerHTML = availableCategories.map((cat, i) => `
    <button class="gallery-filter ${i === 0 ? 'active' : ''}" data-filter="${cat}">
      ${FILTER_LABELS[cat] || cat}
    </button>
  `).join('');

  filtersEl.addEventListener('click', e => {
    const btn = e.target.closest('.gallery-filter');
    if (!btn) return;
    filtersEl.querySelectorAll('.gallery-filter').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.filter);
  });
}

// ── GALLERY RENDER ────────────────────────────────────────
function renderGallery(filter) {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const items = filter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === filter);

  if (items.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem;
                  color:var(--clr-white-30);font-family:var(--font-body);font-size:0.85rem;">
        Próximamente más contenido ✦
      </div>`;
    return;
  }

  grid.innerHTML = items.map(item => `
    <div class="gallery-item" data-id="${item.id}"
         role="button" tabindex="0" aria-label="Ver ${item.name}">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="gallery-overlay">
        <span class="gallery-item-cat">${MENU_CATEGORIES[item.category]}</span>
        <h3 class="gallery-item-name">${item.name}</h3>
        <span class="gallery-item-price">${item.priceLabel || `$${item.price.toFixed(2)}`}</span>
      </div>
    </div>
  `).join('');

  // Click para abrir modal
  grid.addEventListener('click', e => {
    const item = e.target.closest('.gallery-item[data-id]');
    if (item) openModal(item.dataset.id);
  });

  // Teclado accesible
  grid.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openModal(item.dataset.id);
    });
  });
}

// ── MODAL ─────────────────────────────────────────────────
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
  orderBtn.href = `https://wa.me/593979487721?text=${waMsg}`;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  
  // Ocultar navbar
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.classList.add('hidden');
}

function setupModalClose() {
  const overlay = document.getElementById('menuModal');
  if (!overlay) return;

  overlay.addEventListener('click', e => {
    if (e.target === overlay || e.target.closest('.modal-close')) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      
      // Mostrar navbar
      const navbar = document.getElementById('navbar');
      if (navbar) navbar.classList.remove('hidden');
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      
      // Mostrar navbar
      const navbar = document.getElementById('navbar');
      if (navbar) navbar.classList.remove('hidden');
    }
  });
}
