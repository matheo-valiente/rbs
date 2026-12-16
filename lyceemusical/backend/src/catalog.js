// Single source of truth for what can be bought and at what price.
// The frontend only ever sends { productId, size, qty } — prices are never
// trusted from the client.
//
// `contains` drives the per-person limits (a pack counts as 1 CD + 1 t-shirt).
// Photos : il suffit de déposer les fichiers dans frontend/public/media/products/
// avec ces noms (carré, 1200×1200 conseillé). `imageBack` = 2e photo affichée
// au survol (dos du t-shirt…). Tant qu'un fichier manque, un dessin le remplace.

const TSHIRT_SIZES = ['S', 'M', 'L', 'XL'];

// Offres avec vinyle : vendues par notre fabricant de vinyles (Diggers Factory),
// pas sur ce site. Le bouton ouvre leur store dans un nouvel onglet : pas de
// panier, pas de paiement chez nous, livraison calculée chez eux. Le store est
// protégé par un code d'accès, affiché sur la carte et copié au clic.
// Un lien propre à chaque offre ? Le mettre dans `url` de l'offre concernée.
const DIGGERS = {
  seller: 'Diggers Factory',
  url: 'https://lyceemusical.diggers.store/fr',
  code: 'L1',
};

const PRODUCTS = [
  {
    id: 'pack-vinyle',
    name: 'PACK VINYLE + CD + T-SHIRT',
    shortName: 'PACK COMPLET',
    price: 5000,
    badge: 'PACK COMPLET',
    featured: true,
    external: { ...DIGGERS },
    contains: { cd: 0, tshirt: 0 },
    sizes: null,
    includes: ['1 vinyle de l’EP « Lycée Musical »', '1 CD de l’EP, avec le bonus « Les mots doux »', '1 T-shirt officiel Lycée Musical — blanc'],
    description: 'Le vinyle, le CD (avec son titre bonus exclusif) et le t-shirt officiel blanc Lycée Musical.',
    tagline: 'Le vinyle + le CD + le t-shirt officiel',
    image: '/media/products/pack-vinyle.jpg',
    imageBack: '/media/products/vinyle.jpg',
    imageAlt: 'T-shirt blanc « Lycée Musical », vinyle et CD de l’EP',
  },
  {
    id: 'vinyle-tshirt',
    name: 'PACK VINYLE + T-SHIRT',
    shortName: 'VINYLE + T-SHIRT',
    price: 4000,
    external: { ...DIGGERS },
    contains: { cd: 0, tshirt: 0 },
    sizes: null,
    includes: ['1 vinyle de l’EP « Lycée Musical »', '1 T-shirt officiel Lycée Musical — blanc'],
    description: 'Le vinyle de l’EP et le t-shirt officiel blanc Lycée Musical.',
    tagline: 'Le vinyle + le t-shirt officiel',
    image: '/media/products/vinyle-tshirt.jpg',
    imageBack: '/media/products/vinyle.jpg',
    imageAlt: 'T-shirt blanc « Lycée Musical » et vinyle de l’EP',
  },
  {
    id: 'vinyle-cd',
    name: 'PACK VINYLE + CD',
    shortName: 'VINYLE + CD',
    price: 3500,
    external: { ...DIGGERS },
    contains: { cd: 0, tshirt: 0 },
    sizes: null,
    includes: ['1 vinyle de l’EP « Lycée Musical »', '1 CD de l’EP, avec le bonus « Les mots doux »'],
    description: 'L’EP en vinyle et en CD, avec « Les mots doux », le titre bonus exclusif au CD.',
    tagline: 'Le vinyle + le CD',
    image: '/media/products/vinyle-cd.jpg',
    imageBack: '/media/products/vinyle.jpg',
    imageAlt: 'Vinyle et CD de l’EP « Lycée Musical »',
  },
  {
    id: 'pack',
    name: 'PACK CD + T-SHIRT',
    shortName: 'PACK',
    price: 2500,
    badge: 'MEILLEURE OFFRE',
    contains: { cd: 1, tshirt: 1 },
    sizes: TSHIRT_SIZES,
    includes: ['1 CD de l’EP « Lycée Musical » — 6 titres, dont le bonus « Les mots doux »', '1 T-shirt officiel Lycée Musical — blanc'],
    description: 'Le CD (avec son titre bonus exclusif) et le t-shirt officiel blanc Lycée Musical.',
    tagline: 'Le CD + le t-shirt officiel',
    image: '/media/products/pack.jpg',
    imageBack: null,
    imageAlt: 'T-shirt blanc « Lycée Musical » et CD de l’EP',
  },
  {
    id: 'tshirt',
    name: 'T-SHIRT LYCÉE MUSICAL',
    shortName: 'T-SHIRT',
    price: 2000,
    contains: { cd: 0, tshirt: 1 },
    sizes: TSHIRT_SIZES,
    includes: ['1 T-shirt officiel Lycée Musical — blanc, logo « Lycée Musical » sur le devant'],
    description: 'Le t-shirt officiel de l’EP : blanc, avec le logo « Lycée Musical » sur le devant.',
    tagline: 'T-shirt blanc officiel',
    image: '/media/products/tshirt.jpg',
    imageBack: null,
    imageAlt: 'T-shirt blanc « Lycée Musical »',
  },
  {
    id: 'cd',
    name: 'CD — LYCÉE MUSICAL',
    shortName: 'CD',
    price: 1000,
    contains: { cd: 1, tshirt: 0 },
    sizes: null,
    includes: ['1 CD de l’EP « Lycée Musical » — 6 titres', 'Titre bonus « Les mots doux », exclusif au CD'],
    description: 'L’EP en version physique, avec « Les mots doux » : le titre bonus que vous n’entendrez que sur le CD.',
    tagline: '6 titres + 1 bonus exclusif au CD',
    image: '/media/products/cd.jpg',
    imageBack: '/media/products/cd-2.jpg',
    imageAlt: 'CD de l’EP « Lycée Musical »',
  },
];

const getProduct = (id) => PRODUCTS.find((p) => p.id === id) || null;

// Ce qui se vend sur ce site (panier + paiement Stripe).
const isSoldHere = (p) => !!p && !p.external;

module.exports = { PRODUCTS, TSHIRT_SIZES, getProduct, isSoldHere };
