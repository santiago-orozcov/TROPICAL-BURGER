/**
 * TROPICAL BURGER — App Entry Point
 */

import './styles/main.css';
import './styles/navbar.css';
import './styles/hero.css';
import './styles/menu.css';
import './styles/sections.css';

import { initNavbar }  from './modules/navbar.js';
import { initMenu }    from './modules/menu.js';
import { initPromos }  from './modules/promos.js';
import { initGallery } from './modules/gallery.js';
import { initContact, initReveal } from './modules/contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMenu();
  initPromos();
  initGallery();
  initContact();
  initReveal();

  console.log('%c🍔 TROPICAL BURGER', 'color:#c8a96e;font-size:18px;font-weight:bold;');
  console.log('%cBuilt with ♥ — v1.0.0', 'color:#666;font-size:12px;');
});
