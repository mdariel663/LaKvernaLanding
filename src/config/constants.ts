export const SITE = {
  name: 'La Kverna',
  tagline: 'pa cuadrar fino',
  description: 'El marketplace cubano donde puedes ofrecer y encontrar de todo, con reputación y sin censura.',
  url: 'https://lakverna.vercel.app',
  year: '2026',
};

export const NAV_ITEMS = [
  { label: 'Inicio', href: '/' },
  { label: 'Características', href: '#features' },
  { label: 'Testimonios', href: '#testimonios' },
  { label: 'Descargar', href: '/descargar' },
  { label: 'Privacidad', href: '/privacidad' },
];

export const FEATURES = [
  {
    icon: '🔥',
    title: 'Sin censura',
    description: 'Publica lo que quieras, dentro de lo legal (y lo que no, también).',
  },
  {
    icon: '🛡️',
    title: 'Reputación de verdad',
    description: 'Compradores y vendedores se califican. La confianza se gana.',
  },
  {
    icon: '💬',
    title: 'Chat en tiempo real',
    description: 'Negocia directamente, sin intermediarios.',
  },
  {
    icon: '📸',
    title: 'Fotos verificadas',
    description: 'Badge especial para anuncios con fotos reales.',
  },
  {
    icon: '🏴‍☠️',
    title: 'Modo Kverna',
    description: 'Contenido sensible para usuarios verificados.',
  },
  {
    icon: '💰',
    title: 'Gratis',
    description: 'Descarga, publica y chatea sin pagar un peso.',
  },
];

export const SCREENSHOTS = [
  {
    src: '/screenshot-home.webp',
    alt: 'Pantalla principal de La Kverna',
    title: 'Home',
  },
  {
    src: '/screenshot-chat.webp',
    alt: 'Chat en La Kverna',
    title: 'Chat',
  },
  {
    src: '/screenshot-listing.webp',
    alt: 'Crear anuncio en La Kverna',
    title: 'Crear Anuncio',
  }, 
];

export const TESTIMONIALS = [
  {
    quote: 'Vendí mi consola en 2 días. La reputación funciona.',
    author: '@yander_cubano',
  },
  {
    quote: 'Encontré lo que buscaba en menos de una semana.',
    author: '@maria_hab',
  },
  {
    quote: 'El mejor lugar para comprar y vender en Cuba.',
    author: '@carlos_ldr',
  },
];

export const APPS = {
  downloadUrl: 'https://nniojcwftuvreonzmmna.supabase.co/storage/v1/object/public/updates/lakverna.apk',
  version: '1.0.0',
  size: '25 MB' ,
  releaseNote: 'Primera versión de La Kverna - El marketplace cubano donde puedes ofrecer y encontrar de todo, con reputación y sin censura.'

};
