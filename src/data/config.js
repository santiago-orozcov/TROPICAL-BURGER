// ============================================================
// CONFIGURACIÓN GLOBAL DEL SITIO
// Actualiza aquí: links de redes, teléfono, horarios
// ============================================================

export const siteConfig = {
  name: 'Tropical Burger',
  tagline: 'El sabor auténtico que te hace volver',
  phone: '+593 97 948 7721',
  whatsappNumber: '593979487721',
  whatsappMessage: 'Hola, quiero hacer un pedido 🍔',

  social: {
    whatsapp: 'https://wa.me/593979487721?text=Hola%2C%20quiero%20hacer%20un%20pedido%20%F0%9F%8D%94',
    instagram: 'https://www.instagram.com/tropicalburger__?igsh=ZG5neWR1dHM3MTI1',   // ← actualizar con link real
    facebook:  'https://www.facebook.com/share/18dKu2ybkQ/?mibextid=wwXIfr',        // ← actualizar con link real
    tiktok:    'https://www.tiktok.com/@tropicalburger?_r=1&_t=ZS-96JFENF4Hmq',        // ← actualizar con link real
  },

  hours: [
    { day: 'Viernes',  open: '18:00', close: '22:30', highlight: null },
    { day: 'Sábado',   open: '18:00', close: '22:30', highlight: null },
    { day: 'Domingo',  open: '18:00', close: '22:30', highlight: null },
  ],

  meta: {
    description: 'Tropical Burger: hamburguesas artesanales con carne mixta, quesos premium, piña caramelizada y panes a elección. Pide ahora por WhatsApp.',
    ogImage: '/IMG/logo-circular.png',
    locale: 'es_EC',
  },
};
