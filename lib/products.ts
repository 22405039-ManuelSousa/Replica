export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  notes: {
    top: string[];
    middle: string[];
    base: string[];
  };
  image?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Jazz Club',
    brand: 'Maison Margiela',
    price: 125,
    description: 'A sophisticated blend of tobacco, rum, and vanilla that evokes the atmosphere of a jazz club.',
    notes: {
      top: ['Pink Pepper', 'Lemon', 'Neroli'],
      middle: ['Rum', 'Clary Sage', 'Java Vetiver Oil'],
      base: ['Tobacco Leaf', 'Vanilla Bean', 'Styrax']
    }
  },
  {
    id: '2',
    name: 'By the Fireplace',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Warm and cozy, like sitting by a crackling fireplace on a winter evening.',
    notes: {
      top: ['Pink Pepper', 'Orange Blossom', 'Clove Oil'],
      middle: ['Chestnut', 'Guaiac Wood', 'Cashmeran'],
      base: ['Vanilla', 'Musk']
    }
  },
  {
    id: '3',
    name: 'Lazy Sunday Morning',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Soft skin and bed linen - the comfort of a lazy Sunday morning.',
    notes: {
      top: ['Aldehydes', 'Pear', 'Bergamot'],
      middle: ['Lily of the Valley', 'Rose', 'Orange Blossom'],
      base: ['Musk', 'White Woods', 'Patchouli']
    }
  },
  {
    id: '4',
    name: 'Beach Walk',
    brand: 'Maison Margiela',
    price: 125,
    description: 'A sunny, fresh fragrance that captures the essence of a beach stroll.',
    notes: {
      top: ['Bergamot', 'Pink Pepper', 'Lemon'],
      middle: ['Ylang-Ylang', 'Coconut Water', 'Geranium'],
      base: ['Musk', 'Benzoin', 'Cedar']
    }
  },
  {
    id: '5',
    name: 'Whispers in the Library',
    brand: 'Maison Margiela',
    price: 125,
    description: 'The scent of old books, waxed wood, and quiet contemplation.',
    notes: {
      top: ['Pepper', 'Orange Blossom'],
      middle: ['Cedar', 'Vetiver'],
      base: ['Vanilla', 'Tonka Bean']
    }
  },
  {
    id: '6',
    name: 'Flower Market',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Fresh flowers at dawn - a vibrant bouquet of spring blooms.',
    notes: {
      top: ['Freesia', 'Rose', 'Sambac Jasmine'],
      middle: ['Tuberose', 'Jasmine', 'Lily of the Valley'],
      base: ['Musk', 'Patchouli']
    }
  },
  {
    id: '7',
    name: 'At the Barber\'s',
    brand: 'Maison Margiela',
    price: 125,
    description: 'The classic scent of a traditional barbershop.',
    notes: {
      top: ['Bergamot', 'Black Pepper', 'White Neroli'],
      middle: ['Lavender', 'Rosemary', 'Basil'],
      base: ['Tonka Bean', 'Oakmoss', 'White Musk']
    }
  },
  {
    id: '8',
    name: 'Sailing Day',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Fresh sea air and aquatic notes that evoke a day on the water.',
    notes: {
      top: ['Sea Salt', 'Aldehydes', 'Red Coriander'],
      middle: ['Rose Water', 'Sage', 'Geranium'],
      base: ['Amberwood', 'Musk', 'Ambergris']
    }
  },
  {
    id: '9',
    name: 'Coffee Break',
    brand: 'Maison Margiela',
    price: 125,
    description: 'The comforting aroma of coffee and pastries in a cozy café.',
    notes: {
      top: ['Coffee', 'Pink Pepper', 'Cardamom'],
      middle: ['Vanilla', 'Tonka Bean', 'Hazelnut'],
      base: ['Cedar', 'Patchouli', 'White Musk']
    }
  },
  {
    id: '10',
    name: 'Bubble Bath',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Clean, soapy, and refreshing - like stepping out of a luxurious bath.',
    notes: {
      top: ['Aldehydes', 'Bergamot', 'Pink Pepper'],
      middle: ['Soap Accord', 'Rose', 'Lavender'],
      base: ['White Musk', 'Coconut', 'Vanilla']
    }
  },
  {
    id: '11',
    name: 'Springtime in a Park',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Fresh green notes and blooming flowers in a city park.',
    notes: {
      top: ['Bergamot', 'Blackcurrant', 'Pear'],
      middle: ['Lily of the Valley', 'Jasmine', 'Rose'],
      base: ['Musk', 'Cedar', 'Patchouli']
    }
  },
  {
    id: '12',
    name: 'Under the Lemon Trees',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Sun-drenched Mediterranean garden with citrus and herbs.',
    notes: {
      top: ['Lemon', 'Bergamot', 'Mint'],
      middle: ['Petitgrain', 'Green Tea', 'Fennel'],
      base: ['Musk', 'Cedar', 'White Woods']
    }
  },
  {
    id: '13',
    name: 'Matcha Meditation',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Calming green tea ceremony in a zen garden.',
    notes: {
      top: ['Bergamot', 'Mandarin', 'Green Tea'],
      middle: ['Matcha', 'Jasmine', 'Orange Blossom'],
      base: ['Musk', 'White Woods', 'Moss']
    }
  },
  {
    id: '14',
    name: 'When the Rain Stops',
    brand: 'Maison Margiela',
    price: 125,
    description: 'Petrichor and fresh air after a summer rain.',
    notes: {
      top: ['Water Notes', 'Cypress', 'Pink Pepper'],
      middle: ['Rose', 'Jasmine', 'Patchouli'],
      base: ['Musk', 'Cedar', 'Amber']
    }
  }
];


