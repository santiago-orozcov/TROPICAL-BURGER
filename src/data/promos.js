/**
 * TROPICAL BURGER — Promociones Semanales
 * ─────────────────────────────────────────
 * ✏️  EDITA AQUÍ para cambiar las promos sin tocar más código.
 *
 * Campos por promo:
 *   id        → identificador único (sin espacios)
 *   active    → true/false para mostrar u ocultar
 *   badge     → etiqueta superior (ej: "Esta semana", "Fin de semana")
 *   title     → título llamativo de la promo
 *   subtitle  → descripción corta
 *   highlight → texto resaltado (precio, descuento, etc.)
 *   validUntil→ texto de vigencia (ej: "Válido hasta el domingo")
 *   emoji     → ícono decorativo
 *   cta       → texto del botón de acción
 *   ctaLink   → link del botón (WhatsApp o sección)
 *   theme     → 'gold' | 'fire' | 'tropical' | 'dark'
 */

export const PROMOS = [
  {
    id: 'viernes-cheezy-duo',
    active: true,
    badge: 'Cada Viernes',
    title: 'CHEEZY DUO',
    subtitle: 'La promo más esperada de la semana. Solo los viernes.',
    highlight: 'Precio especial',
    validUntil: 'Válido todos los viernes 18:00 – 22:30',
    emoji: '🧀',
    cta: 'Pedir ahora',
    ctaLink: 'https://wa.me/593979487721?text=Hola%2C%20quiero%20el%20Cheezy%20Duo%20del%20viernes%20%F0%9F%A7%80',
    theme: 'gold',
    menuItemId: 'cheezy-duo',
    hasViewMore: true,
  },
  {
    id: 'monster-weekend',
    active: true,
    badge: 'Fin de semana',
    title: 'MONSTER EXPERIENCE',
    subtitle: 'Sábado y domingo. La Monster Burger con papas grandes incluidas.',
    highlight: 'Combo completo',
    validUntil: 'Sábados y domingos mientras dure',
    emoji: '🔥',
    cta: 'Quiero mi Monster',
    ctaLink: 'https://wa.me/593979487721?text=Hola%2C%20quiero%20el%20combo%20Monster%20del%20fin%20de%20semana%20%F0%9F%94%A5',
    theme: 'fire',
    menuItemId: 'monster',
    hasViewMore: true,
  },
  // ── EJEMPLO DE PROMO DESACTIVADA ──────────────────────────────────
  // {
  //   id: 'promo-fiestas',
  //   active: false,
  //   badge: 'Edición Especial',
  //   title: 'FIESTAS PATRIAS',
  //   subtitle: '2x1 en hamburguesas seleccionadas.',
  //   highlight: '2 × 1',
  //   validUntil: 'Del 10 al 12 de agosto',
  //   emoji: '🇪🇨',
  //   cta: 'Aprovechar oferta',
  //   ctaLink: 'https://wa.me/593979487721',
  //   theme: 'tropical',
  // },
];

/**
 * Horario de atención — edita si cambia el horario
 */
export const SCHEDULE = [
  { day: 'Viernes',  open: '18:00', close: '22:30', promo: null },
  { day: 'Sábado',   open: '18:00', close: '22:30', promo: null },
  { day: 'Domingo',  open: '18:00', close: '22:30', promo: null },
];

/**
 * Info de contacto — edita si cambia el número o redes
 */
export const CONTACT = {
  whatsapp: '593979487721',
  whatsappMsg: 'Hola%2C%20quiero%20hacer%20un%20pedido%20%F0%9F%8D%94',
  phone: '+593 97 948 7721',
  instagram: 'https://www.instagram.com/tropicalburger__?igsh=ZG5neWR1dHM3MTI1',
  facebook:  'https://www.facebook.com/share/18dKu2ybkQ/?mibextid=wwXIfr',
  tiktok:    'https://www.tiktok.com/@tropicalburger?_r=1&_t=ZS-96JFENF4Hmq',
};
