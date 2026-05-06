const featuredProducts = [
  {
    _id: 'fallback-v60-starter-kit',
    name: 'Bean There V60 Starter Kit',
    description:
      'Begin your pour-over journey with a complete V60 kit that balances control, clarity, and a calm brewing ritual.',
    price: 10490,
    category: 'pour-over',
    tags: ['v60', 'starter-kit', 'pour-over', 'home-brewing'],
    imageUrl: '/listed_products/product5.png',
    imageAlt: 'Bean There V60 Starter Kit',
    stock: 35,
  },
  {
    _id: 'fallback-precision-kettle',
    name: 'Brew That Precision Kettle 900ml',
    description:
      'A brushed stainless steel gooseneck kettle with precise pour control and an even heat profile.',
    price: 13490,
    category: 'kettles',
    tags: ['kettle', 'gooseneck', 'pour-control', 'barista'],
    imageUrl: '/listed_products/product0.png',
    imageAlt: 'Brew That Precision Kettle 900ml',
    stock: 22,
  },
  {
    _id: 'fallback-flat-burr-grinder',
    name: 'Flat Burr Hand Grinder Pro',
    description:
      'A compact hand grinder with commercial-style burrs and fine-grain grind adjustment for consistent results.',
    price: 18990,
    category: 'grinders',
    tags: ['grinder', 'hand-grinder', 'burr', 'precision'],
    imageUrl: '/listed_products/product1.png',
    imageAlt: 'Flat Burr Hand Grinder Pro',
    stock: 18,
  },
  {
    _id: 'fallback-aeropress-travel-set',
    name: 'AeroPress Travel Brew Set',
    description:
      'A portable brewing set built for quick extraction, clean flavor, and coffee anywhere you need it.',
    price: 7490,
    category: 'aeropress',
    tags: ['aeropress', 'travel', 'compact', 'quick-brew'],
    imageUrl: '/listed_products/product2.png',
    imageAlt: 'AeroPress Travel Brew Set',
    stock: 40,
  },
  {
    _id: 'fallback-french-press-bundle',
    name: 'French Press Ritual Bundle',
    description:
      'An elegant immersion brewing bundle that delivers full-bodied extraction with a refined presentation.',
    price: 5490,
    category: 'french-press',
    tags: ['french-press', 'full-body', 'bundle', 'daily-brew'],
    imageUrl: '/listed_products/product3.png',
    imageAlt: 'French Press Ritual Bundle',
    stock: 28,
  },
  {
    _id: 'fallback-digital-scale-timer',
    name: 'Digital Brew Scale + Timer',
    description:
      'A precision scale with a built-in timer for exact ratios, repeatable pours, and cleaner brew workflow.',
    price: 4990,
    category: 'tools',
    tags: ['scale', 'timer', 'ratio', 'consistency'],
    imageUrl: '/listed_products/product4.png',
    imageAlt: 'Digital Brew Scale + Timer',
    stock: 45,
  },
  {
    _id: 'fallback-espresso-accessory-pack',
    name: 'Home Espresso Accessory Pack',
    description:
      'A balanced espresso toolkit with the essentials for cleaner puck prep and more consistent extraction.',
    price: 15990,
    category: 'espresso-tools',
    tags: ['espresso', 'tamper', 'portafilter', 'distribution'],
    imageUrl: '/listed_products/product6.png',
    imageAlt: 'Home Espresso Accessory Pack',
    stock: 16,
  },
];

const fallbackCategories = [...new Set(featuredProducts.map((product) => product.category))];
const fallbackTags = [...new Set(featuredProducts.flatMap((product) => product.tags))];

export const fallbackProductCatalog = featuredProducts;
export const fallbackProductCategories = fallbackCategories;
export const fallbackProductTags = fallbackTags;
