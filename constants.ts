import { Product } from './types';

// Initial Version
export const DATA_VERSION = 1000;

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'VINTAGE RACING JACKET',
    price: 4500,
    category: 'JACKETS',
    size: 'L',
    condition: '9/10',
    description: 'Authentic 90s Nascar racing jacket. Heavy cotton blend with embroidered patches. Excellent condition with minor distressing for that true vintage feel.',
    images: [
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1559551409-dadc959f76b8?q=80&w=1000&auto=format&fit=crop'
    ]
  },
  {
    id: '2',
    name: 'ACID WASH OVERSIZED TEE',
    price: 1200,
    category: 'TEES',
    size: 'XL',
    condition: '10/10',
    description: 'Heavyweight cotton oversized tee with custom acid wash finish. Puff print graphic on back.',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop'
    ]
  },
  {
    id: '3',
    name: 'CARHARTT DETROIT JACKET',
    price: 8500,
    category: 'JACKETS',
    size: 'M',
    condition: '8/10',
    description: 'The holy grail of workwear. Faded black canvas with quilted lining. Boxy cropped fit.',
    images: [
      'https://images.unsplash.com/photo-1544358602-2309e3e7b7f8?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517448931760-9bf4431e505e?q=80&w=1000&auto=format&fit=crop'
    ]
  },
  {
    id: '4',
    name: 'VINTAGE 501 DENIM',
    price: 3200,
    category: 'BOTTOMS',
    size: '32/30',
    condition: 'Vintage',
    description: 'Classic straight leg fit. Light stone wash. Made in USA tags.',
    images: [
      'https://images.unsplash.com/photo-1542272617-08f08630329e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop'
    ]
  }
];