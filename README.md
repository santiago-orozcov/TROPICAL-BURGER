<<<<<<< HEAD
# 🍔 Tropical Burger — Sitio Web Oficial

Sitio web profesional para **Tropical Burger**, construido con **Vite + Vanilla JS** y arquitectura modular.

---

## 🚀 Instalación y uso

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo (con hot reload)
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview
```

---

## 📁 Estructura del proyecto

```
tropical-burger/
│
├── index.html                  # HTML principal (template)
├── vite.config.js              # Configuración de Vite
├── package.json
│
├── public/
│   └── IMG/                    # 📸 Imágenes del menú y logo
│       ├── logo-circular.png
│       ├── Golden.jpeg
│       ├── Chiqui.jpeg
│       ├── Bacon-cheezy.jpeg
│       ├── Bacon-rings.jpeg
│       ├── Monster.jpeg
│       ├── MENU_1.jpeg
│       └── MENU_2.jpeg
│
└── src/
    ├── main.js                 # Entry point — importa todo
    │
    ├── data/                   # ✏️ EDITA AQUÍ para cambiar contenido
    │   ├── menu.js             # Productos, precios, ingredientes
    │   └── promos.js           # Promos semanales, horario, contacto
    │
    ├── modules/                # Lógica por sección
    │   ├── navbar.js           # Navegación + scroll + mobile
    │   ├── menu.js             # Render del menú dinámico
    │   ├── promos.js           # Render de promociones
    │   ├── gallery.js          # Galería filtrable + lightbox
    │   └── contact.js          # Redes sociales + reveal animations
    │
    └── styles/                 # CSS modular por sección
        ├── main.css            # Variables globales, reset, utilidades
        ├── navbar.css
        ├── hero.css
        ├── menu.css
        └── sections.css        # Promos, Gallery, About, Contact, Footer
```

---

## ✏️ Cómo actualizar contenido

### Cambiar una promoción semanal
Edita solo `src/data/promos.js`:
```js
{
  id: 'mi-promo',
  active: true,              // false para ocultar sin borrar
  badge: 'Esta semana',
  title: 'PROMO ESPECIAL',
  subtitle: 'Descripción de la promo.',
  highlight: '2×1',
  validUntil: 'Válido hasta el domingo',
  emoji: '🔥',
  cta: 'Aprovechar',
  ctaLink: 'https://wa.me/593979487721?text=...',
  theme: 'gold',             // gold | fire | tropical | dark
}
```

### Agregar un nuevo producto al menú
Edita `src/data/menu.js` — agrega un objeto al array `MENU_ITEMS`:
```js
{
  id: 'nueva-burger',
  category: 'hamburguesas',   // hamburguesas | combos | extras
  name: 'Mi Nueva Burger',
  price: 6.50,
  image: 'IMG/mi-burger.jpeg',
  badge: 'Nuevo',            // null si no hay badge
  description: 'Descripción del producto.',
  ingredients: ['Ingrediente 1', 'Ingrediente 2'],
}
```

### Actualizar redes sociales
Edita el objeto `CONTACT` en `src/data/promos.js`:
```js
export const CONTACT = {
  whatsapp: '593979487721',
  instagram: 'https://instagram.com/tropical_burger',
  facebook:  'https://facebook.com/tropicalburger',
  tiktok:    'https://tiktok.com/@tropicalburger',
};
```

### Cambiar el horario
Edita el array `SCHEDULE` en `src/data/promos.js`.

---

## 🎨 Diseño

- **Tipografía:** Barlow + Barlow Condensed (Google Fonts)
- **Paleta:** Dark background (#0a0a0a) + Gold accent (#c8a96e)
- **Estilo:** Editorial dark, minimalista premium
- **Animaciones:** CSS-only + Intersection Observer

---

## 📦 Deploy

El proyecto puede desplegarse en:
- **Netlify** — arrastrar carpeta `dist/` o conectar repositorio
- **Vercel** — `vercel deploy`
- **GitHub Pages** — con `vite-plugin-gh-pages`

```bash
npm run build
# Subir carpeta dist/ a tu hosting
```
=======
# TROPICAL-BURGER
LANDING PAGE DE TROPICAL BURGER
>>>>>>> e677f88e5ba29c8d9bbc180d57298b97a2d7e8a2
