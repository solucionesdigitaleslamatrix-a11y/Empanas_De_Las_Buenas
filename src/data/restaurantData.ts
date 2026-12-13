export type MenuCategory = 'todas' | 'empanadas' | 'parrilla' | 'bebidas';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'todas'>;
  categoryLabel: string;
  description: string;
  pairingNote: string;
  isStar?: boolean;
}

export interface FeaturedScene {
  id: string;
  title: string;
  tag: string;
  caption: string;
  dishesShown: string[];
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const rawBaseUrl =
  typeof import.meta !== 'undefined' &&
  (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL
    ? (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env!.BASE_URL!
    : '/';

const normalizedBaseUrl = rawBaseUrl.endsWith('/') ? rawBaseUrl : `${rawBaseUrl}/`;

export function assetPath(relativePath: string): string {
  return `${normalizedBaseUrl}${relativePath.replace(/^\/+/, '')}`;
}

export const BUSINESS_INFO = {
  name: 'Empanadas de las buenas',
  sector: 'Gastronomía tradicional colombiana',
  address: 'Cl. 37 Sur #78c-29, Bogotá',
  landmark: 'Zona de Kennedy',
  neighborhood: 'Localidad de Kennedy, Bogotá',
  phoneDisplay: '(601) 2643513',
  phoneHref: 'tel:+576012643513',
  whatsappDisplay: '+57 310 5745764',
  whatsappDigits: '573105745764',
  whatsappHref: 'https://wa.me/573105745764',
  scheduleWeek: 'Lunes a sábado: 8:30 a. m. a 10:00 p. m.',
  scheduleSunday: 'Domingos: 8:30 a. m. a 9:00 p. m.',
  facebookReference: 'Empanadas de las Buenas',
  facebookUrl: 'https://www.facebook.com/Empanadasdelasbuenas/?locale=es_LA',
  instagramHandle: '@empanadasdb',
  instagramUrl: 'https://www.instagram.com/empanadasdb/?hl=es',
  logoSrc: assetPath('assets/aistudio/LOGO_c0654fb7.png'),
  payments: 'Efectivo y tarjetas',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'empanada-carne',
    name: 'Empanada de carne',
    category: 'empanadas',
    categoryLabel: 'Empanadas estrella',
    description: 'Masa dorada y crocante por fuera con relleno tradicional de carne sazonada.',
    pairingNote: 'Acompañada con ají de la casa y limón.',
    isStar: true,
  },
  {
    id: 'empanada-pollo',
    name: 'Empanada de pollo',
    category: 'empanadas',
    categoryLabel: 'Empanadas estrella',
    description: 'Corteza firme y crujiente con relleno sabroso de pollo.',
    pairingNote: 'Ideal para media mañana o para compartir.',
    isStar: true,
  },
  {
    id: 'empanada-mixta',
    name: 'Empanada mixta',
    category: 'empanadas',
    categoryLabel: 'Empanadas estrella',
    description: 'Combinación equilibrada de pollo y carne en la misma empanada tradicional.',
    pairingNote: 'Opción completa para acompañar con limón y ají.',
    isStar: true,
  },
  {
    id: 'churrasco',
    name: 'Churrasco',
    category: 'parrilla',
    categoryLabel: 'Parrilla',
    description: 'Corte a la parrilla servido con papas a la francesa.',
    pairingNote: 'Disponible para mesa, para llevar o domicilio.',
  },
  {
    id: 'costillitas-bbq',
    name: 'Costillitas BBQ',
    category: 'parrilla',
    categoryLabel: 'Parrilla',
    description: 'Costillitas bañadas en salsa BBQ como parte de nuestra oferta de parrilla.',
    pairingNote: 'Consulta disponibilidad y acompañamientos por teléfono.',
  },
  {
    id: 'pincho-mixto',
    name: 'Pincho mixto',
    category: 'parrilla',
    categoryLabel: 'Parrilla',
    description: 'Brocheta mixta de la línea de parrilla tradicional.',
    pairingNote: 'Buena opción para almuerzo o cena informal.',
  },
  {
    id: 'chorizo-limon-arepa',
    name: 'Chorizo con limón y arepa',
    category: 'parrilla',
    categoryLabel: 'Parrilla',
    description: 'Chorizo a la parrilla acompañado con cascos de limón fresco y arepa.',
    pairingNote: 'Disponible para mesa, para llevar o domicilio.',
  },
  {
    id: 'salchipapas',
    name: 'Salchipapas',
    category: 'parrilla',
    categoryLabel: 'Comida rápida',
    description: 'Papas doradas con salchicha picada y salsas para acompañar.',
    pairingNote: 'Clásico de comida rápida para compartir en mesa o llevar.',
  },
  {
    id: 'patacon-gratinado',
    name: 'Patacón gratinado',
    category: 'parrilla',
    categoryLabel: 'Comida rápida',
    description: 'Plátano verde frito cubierto con queso fundido dorado.',
    pairingNote: 'Crujiente por debajo y gratinado por encima.',
  },
  {
    id: 'combo-hamburguesa-doble',
    name: 'Combo hamburguesa doble carne',
    category: 'parrilla',
    categoryLabel: 'Comida rápida',
    description: 'Hamburguesa doble carne con vegetales frescos, queso y acompañamiento.',
    pairingNote: 'Opción abundante de nuestra línea de comidas rápidas.',
  },
  {
    id: 'perros-calientes',
    name: 'Perros calientes con papas',
    category: 'parrilla',
    categoryLabel: 'Comida rápida',
    description: 'Perro caliente con queso fundido servido con porción de papas a la francesa.',
    pairingNote: 'Para comer en el local o pedir a domicilio.',
  },
  {
    id: 'jugo-mango',
    name: 'Jugo de mango',
    category: 'bebidas',
    categoryLabel: 'Bebidas',
    description: 'Bebida refrescante de mango para acompañar cualquier plato.',
    pairingNote: 'Servido bien frío.',
  },
  {
    id: 'limonada-hierbabuena',
    name: 'Limonada de hierbabuena',
    category: 'bebidas',
    categoryLabel: 'Bebidas',
    description: 'Limonada fría con hierbabuena de sabor fresco y ligero.',
    pairingNote: 'Compañía tradicional para empanadas y parrilla.',
  },
  {
    id: 'gaseosas-vidrio-350ml',
    name: 'Gaseosas en vidrio (350 ml)',
    category: 'bebidas',
    categoryLabel: 'Bebidas',
    description: 'Gaseosas frías en presentación de botella de vidrio de 350 ml.',
    pairingNote: 'Consulta los sabores disponibles del día por WhatsApp, teléfono o en mostrador.',
  },
];

/* Escenas fotográficas del menú para la vista general */
export const FEATURED_SCENES: FeaturedScene[] = [
  {
    id: 'escena-empanadas',
    title: 'Empanadas con ají de la casa y limonada',
    tag: 'Producto estrella',
    caption: 'Bandejas con empanadas doradas, cascos de limón fresco, ají de la casa y bebida fría.',
    dishesShown: ['Empanada de carne', 'Empanada de pollo', 'Empanada mixta'],
    image: assetPath('assets/aistudio/EMPANADA_-_BEBIDAS_f71a68a0.jpeg'),
    imageAlt: 'Bandejas de empanadas colombianas doradas acompañadas de ají de la casa, limones y limonada',
  },
  {
    id: 'escena-mesa-completa',
    title: 'Mesa completa de parrilla, fritos y bebidas',
    tag: 'Mesa compartida',
    caption: 'Vista de mesa con churrasco, patacón gratinado, hamburguesa, perro, salchipapas, empanadas y bebidas.',
    dishesShown: ['Churrasco', 'Patacón gratinado', 'Limonada de hierbabuena'],
    image: assetPath('assets/aistudio/TODOS_LOS_PRODUCTOS_8d4d4cfe.jpeg'),
    imageAlt: 'Mesa servida en el salón con churrasco, empanadas abiertas, patacones gratinados, salchipapas, hamburguesa, perro y bebidas',
  },
  {
    id: 'escena-rapidas',
    title: 'Comidas rápidas y canasta de empanadas',
    tag: 'Antojo y cena',
    caption: 'Hamburguesa doble, perro caliente con queso gratinado, ají y canasta tradicional de empanadas.',
    dishesShown: ['Combo hamburguesa doble carne', 'Perros calientes con papas'],
    image: assetPath('assets/aistudio/PERRO_-_HAMBURGUESA_8c012672.jpeg'),
    imageAlt: 'Hamburguesa doble carne, perro caliente gratinado, salsa ají y canasta de empanadas',
  },
  {
    id: 'escena-salon',
    title: 'Perro caliente con papas y salchipapas en salón',
    tag: 'Servicio en mesa',
    caption: 'Platos servidos en las mesas del restaurante con servilletero de marca y ají verde.',
    dishesShown: ['Perros calientes con papas', 'Salchipapas'],
    image: assetPath('assets/aistudio/PERRO_-_PATACON_68861a74.jpeg'),
    imageAlt: 'Perro caliente gratinado con papas a la francesa, salchipapas con patacón y mesas del restaurante',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-horario',
    question: '¿Cuál es el horario de atención?',
    answer: 'De lunes a sábado de 8:30 a. m. a 10:00 p. m., y domingos de 8:30 a. m. a 9:00 p. m.',
  },
  {
    id: 'faq-ubicacion',
    question: '¿Dónde están ubicados exactamente en Kennedy?',
    answer: 'En la Cl. 37 Sur #78c-29, en la localidad de Kennedy, Bogotá.',
  },
  {
    id: 'faq-servicios',
    question: '¿Ofrecen atención en mesa, para llevar y domicilio?',
    answer: 'Sí. Atendemos consumo en el lugar, pedidos para llevar en mostrador y entregas a domicilio por WhatsApp (+57 310 5745764) o llamando al (601) 2643513.',
  },
  {
    id: 'faq-pagos',
    question: '¿Qué medios de pago reciben?',
    answer: 'Recibimos pagos en efectivo y con tarjetas.',
  },
  {
    id: 'faq-precios',
    question: '¿Dónde consulto el precio exacto de cada producto o combo?',
    answer: 'Los valores vigentes de cada plato, combo o porción se confirman directamente por WhatsApp al +57 310 5745764, llamando al (601) 2643513 o en el mostrador del local.',
  },
];
