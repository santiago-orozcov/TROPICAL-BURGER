/**
 * TROPICAL BURGER — Data del Menú
 * ─────────────────────────────────
 * Para añadir o editar productos, modifica este archivo.
 */

export const MENU_CATEGORIES = {
  hamburguesas: 'Hamburguesas',
  combos: 'Combos Especiales',
  extras: 'Extras & Bebidas',
};

export const MENU_ITEMS = [
  // ── HAMBURGUESAS ──────────────────────────────────────────────────
  {
    id: 'golden-bacon',
    category: 'hamburguesas',
    name: 'Golden Bacon Burger',
    price: 4.00,
    image: 'IMG/Golden.jpeg',
    badge: null,
    description: 'La entrada perfecta al mundo Tropical. Carne mixta jugosa con bacon crujiente y queso fundido.',
    ingredients: ['Carne mixta res/cerdo 130g','Bacon crujiente','Queso amarillo fundido','Lechuga fresca','Tomate','Salsa especial Tropical','Pan a elección'],
  },
  {
    id: 'chiqui',
    category: 'hamburguesas',
    name: 'Tropical Chiqui Burger',
    price: 5.00,
    image: 'IMG/Chiqui.jpeg',
    badge: null,
    description: 'Nuestra clásica con identidad propia. Piña caramelizada que marca la diferencia en cada bocado.',
    ingredients: ['Carne mixta res/cerdo 130g','Piña caramelizada','Queso mozzarella','Lechuga','Tomate','Cebolla caramelizada','Pan de papa o pretzel'],
  },
  {
    id: 'bacon-cheezy',
    category: 'hamburguesas',
    name: 'Tropical Bacon Cheezy',
    price: 5.50,
    image: 'IMG/Bacon-cheezy.jpeg',
    badge: null,
    description: 'Para los amantes del queso. Doble capa de queso premium con bacon al punto perfecto.',
    ingredients: ['Carne mixta res/cerdo 130g','Doble queso premium','Bacon crujiente','Jalapeños opcionales','Salsa BBQ','Pan de orégano mozzarella'],
  },
  {
    id: 'bacon-rings',
    category: 'hamburguesas',
    name: 'Tropical Bacon Rings',
    price: 6.00,
    image: 'IMG/Bacon-rings.jpeg',
    badge: 'Popular',
    description: 'Coronada con aros de cebolla crujientes. Una textura única que no encontrarás en otro lugar.',
    ingredients: ['Carne mixta res/cerdo 130g','Aros de cebolla crujientes','Bacon','Queso cheddar','Salsa ranch','Pan brioche vainilla'],
  },
  {
    id: 'monster',
    category: 'hamburguesas',
    name: 'Tropical Monster Burger',
    price: 8.00,
    image: 'IMG/Monster.jpeg',
    badge: 'Top ✦',
    description: 'El rey del menú. Para quienes no tienen miedo al sabor extremo.',
    ingredients: ['Doble carne mixta res/cerdo 130g c/u','Bacon doble','Doble queso premium','Piña caramelizada','Aros de cebolla','Chorizo argentino','Salsas especiales Tropical','Pan pretzel o brioche'],
  },

  // ── COMBOS ────────────────────────────────────────────────────────

  {
    id: 'cheezy-duo',
    category: 'combos',
    name: 'Cheezy Duo',
    price: 10.00,
    priceLabel: 'Desde $10.00',
    image: 'IMG/chezzy_duo.jpeg',
    badge: 'Viernes ✦',
    description: 'El combo estrella de los viernes. Pensado para compartir o atacar solo.',
    ingredients: ['Dos Tropical Cheezy Burger','Papas grandes','Bebida 2L a elección'],
  },

  // ── EXTRAS & BEBIDAS ──────────────────────────────────────────────
  {
    id: 'papas-grandes',
    category: 'extras',
    name: 'Papas Grandes',
    price: 2.00,
    image: null,
    badge: null,
    description: 'Papas fritas grandes, crujientes por fuera y suaves por dentro.',
    ingredients: [],
  },
  {
    id: 'aros-cebolla',
    category: 'extras',
    name: 'Aros de Cebolla',
    price: 2.00,
    image: null,
    badge: null,
    description: 'Aros de cebolla en tempura, perfectamente dorados.',
    ingredients: [],
  },
  {
    id: 'carne-queso',
    category: 'extras',
    name: 'Carne Mixta 130g + Queso',
    price: 3.00,
    image: null,
    badge: null,
    description: 'Porción extra de carne mixta res/cerdo con queso fundido.',
    ingredients: [],
  },
  {
    id: 'chorizo-argentino',
    category: 'extras',
    name: 'Chorizo Argentino',
    price: 2.50,
    image: null,
    badge: null,
    description: 'Chorizo argentino a la plancha, jugoso y aromático.',
    ingredients: [],
  },
  {
    id: 'bebidas',
    category: 'extras',
    name: 'Bebidas',
    price: 1.00,
    priceLabel: 'Desde $1.00',
    image: null,
    badge: null,
    description: 'Variedad de bebidas frías para acompañar tu pedido.',
    ingredients: [],
  },
    {
    id: 'Salchipapa',
    category: 'extras',
    name: 'SalchiPapa',
    price: 3.50,
    priceLabel: '$3.50',
    image: null,
    badge: null,
    description: 'Salchipapa Tropical: papas fritas caseras con salchicha, con dos de nuestras salsas especiales. El acompañante perfecto para cualquier hamburguesa.',
    //ingredients: ['Salchipapa Tropcial'],
  },
];
