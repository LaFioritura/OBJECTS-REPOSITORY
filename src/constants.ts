import { Product, EditorialPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'OBJ-JK-01/100',
    name: 'OBJ-JK-01/100',
    description: 'A structural architectural jacket with modular panels. Forged for the modern urban explorer.',
    materials: ['Reinforced Membrane', 'Carbon Fiber', 'Silk lining'],
    price: 1850,
    variants: ['OBSIDIAN', 'CHROME'],
    sku: 'JK-01-100',
    availability: 'Limited',
    images: [
      'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    tags: ['OUTERWEAR', 'MATTER', 'STRUCTURE'],
    collection: 'MATTER SERIES',
    category: 'Jackets',
    stock: 12,
    sales: 45
  },
  {
    id: 'OBJ-BG-02/250',
    name: 'OBJ-BG-02/250',
    description: 'A minimalist structural bag with carbon fiber hardware and geometric obsidian plates. A synthesis of form and utility.',
    materials: ['Buffalo hide', 'Carbon Fiber', 'Obsidian Plates'],
    price: 950,
    variants: ['BLACK', 'CHROME'],
    sku: 'BG-02-250',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800&h=1000',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    tags: ['SADDLEBAG', 'MINIMALIST', 'MATTER'],
    collection: 'MATTER SERIES',
    category: 'Bags',
    stock: 25,
    sales: 112
  },
  {
    id: 'OBJ-AC-03/050',
    name: 'OBJ-AC-03/050',
    description: 'A structural belt with tension-based locking and surgical steel accents.',
    materials: ['Reinforced Membrane', 'Surgical Steel'],
    price: 320,
    variants: ['BLACK', 'CHROME'],
    sku: 'AC-03-050',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1624222247344-550fbad89840?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    tags: ['ACCESSORY', 'TENSION', 'MATTER'],
    collection: 'MATTER SERIES',
    category: 'Accessories',
    stock: 40,
    sales: 89
  },
  {
    id: 'OBJ-SH-04/120',
    name: 'OBJ-SH-04/120',
    description: 'Sleek architectural boots with liquid metal details and transparent soles. Engineered for the future of movement.',
    materials: ['Liquid Metal', 'Reinforced Membrane', 'Carbon Fiber'],
    price: 850,
    variants: ['CHROME', 'OBSIDIAN'],
    sku: 'SH-04-120',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    tags: ['FOOTWEAR', 'STANCE', 'MATTER'],
    collection: 'MATTER SERIES',
    category: 'Shoes',
    stock: 8,
    sales: 34
  },
  {
    id: 'OBJ-BG-05/180',
    name: 'OBJ-BG-05/180',
    description: 'An architectural structural backpack with modular compartments and a reinforced exoskeleton.',
    materials: ['Reinforced Membrane', 'Carbon Fiber', 'Reinforced Polymer'],
    price: 1250,
    variants: ['OBSIDIAN', 'CHROME'],
    sku: 'BG-05-180',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    tags: ['VESSEL', 'MODULAR', 'MATTER'],
    collection: 'MATTER SERIES',
    category: 'Bags',
    stock: 15,
    sales: 67
  },
  {
    id: 'OBJ-EW-07/040',
    name: 'OBJ-EW-07/040',
    description: 'A structural lens for the modern gaze. Forged steel frames with obsidian optics and holographic interface.',
    materials: ['Surgical steel', 'Polarized obsidian glass'],
    price: 450,
    variants: ['CHROME', 'MATTE BLACK'],
    sku: 'EW-07-040',
    availability: 'In Stock',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    tags: ['EYEWEAR', 'OPTICS', 'STYLE'],
    collection: 'OBJECTS SERIES',
    category: 'Eyewear',
    stock: 30,
    sales: 156
  },
  {
    id: 'OBJ-EW-08/060',
    name: 'OBJ-EW-08/060',
    description: 'Monolithic eye protection. A single piece of curved carbon with integrated smart display.',
    materials: ['Carbon fiber', 'Photochromic lens'],
    price: 580,
    variants: ['OBSIDIAN'],
    sku: 'EW-08-060',
    availability: 'Limited',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800&h=1000'
    ],
    tags: ['EYEWEAR', 'MONOLITH', 'STYLE'],
    collection: 'OBJECTS SERIES',
    category: 'Eyewear',
    stock: 5,
    sales: 22
  }
];

export const EDITORIALS: EditorialPost[] = [
  {
    id: 'ED-001',
    title: 'The Process',
    excerpt: 'Time as a catalyst. The slow evolution of form.',
    date: '2026.03.12',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200&h=800',
    category: 'Atelier'
  },
  {
    id: 'ED-002',
    title: 'Duality',
    excerpt: 'The intersection of strength and flexibility.',
    date: '2026.02.28',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200&h=800',
    category: 'Philosophy'
  }
];
