export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  tagline: string;
  scent_family: 'Fresh' | 'Woody' | 'Oriental' | 'Floral' | 'Aromatic';
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  image?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'lazy-sunday-morning',
    name: 'Lazy Sunday Morning',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Fresh',
    notes: {
      top: ['Aldehydes', 'Pear', 'Bergamot'],
      heart: ['Lily of the Valley', 'Rose', 'Orange Blossom'],
      base: ['Musk', 'White Woods', 'Patchouli']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '2',
    slug: 'jazz-club',
    name: 'Jazz Club',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Woody',
    notes: {
      top: ['Pink Pepper', 'Lemon', 'Neroli'],
      heart: ['Rum', 'Clary Sage', 'Java Vetiver Oil'],
      base: ['Tobacco Leaf', 'Vanilla Bean', 'Styrax']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '3',
    slug: 'by-the-fireplace',
    name: 'By the Fireplace',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Woody',
    notes: {
      top: ['Pink Pepper', 'Orange Blossom', 'Clove Oil'],
      heart: ['Chestnut', 'Guaiac Wood', 'Cashmeran'],
      base: ['Vanilla', 'Musk']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '4',
    slug: 'beach-walk',
    name: 'Beach Walk',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Fresh',
    notes: {
      top: ['Bergamot', 'Pink Pepper', 'Lemon'],
      heart: ['Ylang-Ylang', 'Coconut Water', 'Geranium'],
      base: ['Musk', 'Benzoin', 'Cedar']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '5',
    slug: 'under-the-lemon-trees',
    name: 'Under the Lemon Trees',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Fresh',
    notes: {
      top: ['Lemon', 'Bergamot', 'Mint'],
      heart: ['Petitgrain', 'Green Tea', 'Fennel'],
      base: ['Musk', 'Cedar', 'White Woods']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '6',
    slug: 'sailing-day',
    name: 'Sailing Day',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Fresh',
    notes: {
      top: ['Sea Salt', 'Aldehydes', 'Red Coriander'],
      heart: ['Rose Water', 'Sage', 'Geranium'],
      base: ['Amberwood', 'Musk', 'Ambergris']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '7',
    slug: 'whispers-in-the-library',
    name: 'Whispers in the Library',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Woody',
    notes: {
      top: ['Pepper', 'Orange Blossom'],
      heart: ['Cedar', 'Vetiver'],
      base: ['Vanilla', 'Tonka Bean']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '8',
    slug: 'flower-market',
    name: 'Flower Market',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Floral',
    notes: {
      top: ['Freesia', 'Rose', 'Sambac Jasmine'],
      heart: ['Tuberose', 'Jasmine', 'Lily of the Valley'],
      base: ['Musk', 'Patchouli']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '9',
    slug: 'at-the-barbers',
    name: 'At the Barber\'s',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Aromatic',
    notes: {
      top: ['Bergamot', 'Black Pepper', 'White Neroli'],
      heart: ['Lavender', 'Rosemary', 'Basil'],
      base: ['Tonka Bean', 'Oakmoss', 'White Musk']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '10',
    slug: 'coffee-break',
    name: 'Coffee Break',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Oriental',
    notes: {
      top: ['Coffee', 'Pink Pepper', 'Cardamom'],
      heart: ['Vanilla', 'Tonka Bean', 'Hazelnut'],
      base: ['Cedar', 'Patchouli', 'White Musk']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '11',
    slug: 'bubble-bath',
    name: 'Bubble Bath',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Fresh',
    notes: {
      top: ['Aldehydes', 'Bergamot', 'Pink Pepper'],
      heart: ['Soap Accord', 'Rose', 'Lavender'],
      base: ['White Musk', 'Coconut', 'Vanilla']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '12',
    slug: 'springtime-in-a-park',
    name: 'Springtime in a Park',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Floral',
    notes: {
      top: ['Bergamot', 'Blackcurrant', 'Pear'],
      heart: ['Lily of the Valley', 'Jasmine', 'Rose'],
      base: ['Musk', 'Cedar', 'Patchouli']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '13',
    slug: 'matcha-meditation',
    name: 'Matcha Meditation',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Fresh',
    notes: {
      top: ['Bergamot', 'Mandarin', 'Green Tea'],
      heart: ['Matcha', 'Jasmine', 'Orange Blossom'],
      base: ['Musk', 'White Woods', 'Moss']
    },
    image: '/placeholder.jpg'
  },
  {
    id: '14',
    slug: 'when-the-rain-stops',
    name: 'When the Rain Stops',
    price: 120,
    tagline: 'Memory in a fragrance',
    scent_family: 'Fresh',
    notes: {
      top: ['Water Notes', 'Cypress', 'Pink Pepper'],
      heart: ['Rose', 'Jasmine', 'Patchouli'],
      base: ['Musk', 'Cedar', 'Amber']
    },
    image: '/placeholder.jpg'
  }
];


