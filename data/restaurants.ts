import { Restaurant, MenuItem, MenuCategory } from '@/types/restaurant';

export const restaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Karachi Biryani House',
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400',
    rating: 4.5,
    deliveryTime: '25-35 min',
    deliveryFee: 50,
    cuisine: ['Pakistani', 'Biryani', 'Karahi'],
    isOpen: true,
    distance: 1.2,
  },
  {
    id: '2', 
    name: 'BBQ Tonight',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    rating: 4.3,
    deliveryTime: '30-40 min',
    deliveryFee: 60,
    cuisine: ['BBQ', 'Grilled', 'Pakistani'],
    isOpen: true,
    distance: 2.1,
  },
  {
    id: '3',
    name: 'Lahori Chargha',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400',
    rating: 4.7,
    deliveryTime: '20-30 min',
    deliveryFee: 40,
    cuisine: ['Pakistani', 'Chicken', 'Traditional'],
    isOpen: true,
    distance: 0.8,
  },
  {
    id: '4',
    name: 'Desi Dhaba',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
    rating: 4.2,
    deliveryTime: '35-45 min',
    deliveryFee: 70,
    cuisine: ['Pakistani', 'Punjabi', 'Traditional'],
    isOpen: false,
    distance: 3.2,
  },
];

export const menuCategories: Record<string, MenuCategory[]> = {
  '1': [
    {
      id: 'biryani',
      name: 'Biryani',
      items: [
        {
          id: 'chicken-biryani',
          name: 'Chicken Biryani',
          description: 'Aromatic basmati rice with tender chicken pieces and traditional spices',
          price: 450,
          image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=300',
          category: 'biryani',
          isPopular: true,
          isSpicy: true,
        },
        {
          id: 'mutton-biryani',
          name: 'Mutton Biryani',
          description: 'Premium mutton pieces cooked with fragrant basmati rice',
          price: 650,
          image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=300',
          category: 'biryani',
          isSpicy: true,
        },
        {
          id: 'veg-biryani',
          name: 'Vegetable Biryani',
          description: 'Mixed vegetables with aromatic rice and spices',
          price: 350,
          image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=300',
          category: 'biryani',
          isVegetarian: true,
        },
      ],
    },
    {
      id: 'karahi',
      name: 'Karahi',
      items: [
        {
          id: 'chicken-karahi',
          name: 'Chicken Karahi',
          description: 'Traditional chicken karahi with tomatoes and green chilies',
          price: 800,
          image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300',
          category: 'karahi',
          isPopular: true,
          isSpicy: true,
        },
        {
          id: 'mutton-karahi',
          name: 'Mutton Karahi',
          description: 'Tender mutton pieces in rich tomato-based gravy',
          price: 1200,
          image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300',
          category: 'karahi',
          isSpicy: true,
        },
      ],
    },
  ],
  '2': [
    {
      id: 'bbq',
      name: 'BBQ Items',
      items: [
        {
          id: 'chicken-tikka',
          name: 'Chicken Tikka',
          description: 'Grilled chicken pieces marinated in yogurt and spices',
          price: 600,
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300',
          category: 'bbq',
          isPopular: true,
        },
        {
          id: 'seekh-kebab',
          name: 'Seekh Kebab',
          description: 'Minced meat kebabs grilled to perfection',
          price: 500,
          image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300',
          category: 'bbq',
        },
      ],
    },
  ],
  '3': [
    {
      id: 'chicken',
      name: 'Chicken Items',
      items: [
        {
          id: 'lahori-chargha',
          name: 'Lahori Chargha',
          description: 'Whole chicken marinated and fried Lahori style',
          price: 1200,
          image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=300',
          category: 'chicken',
          isPopular: true,
          isSpicy: true,
        },
        {
          id: 'chicken-roast',
          name: 'Chicken Roast',
          description: 'Tender roasted chicken with traditional spices',
          price: 900,
          image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=300',
          category: 'chicken',
        },
      ],
    },
  ],
};

export const cuisineCategories = [
  { id: 'biryani', name: 'Biryani', icon: '🍚', color: '#fd7e14' },
  { id: 'karahi', name: 'Karahi', icon: '🍲', color: '#28a745' },
  { id: 'bbq', name: 'BBQ', icon: '🍖', color: '#dc3545' },
  { id: 'breakfast', name: 'Breakfast', icon: '🥞', color: '#ffc107' },
  { id: 'desserts', name: 'Desserts', icon: '🍰', color: '#e83e8c' },
  { id: 'drinks', name: 'Drinks', icon: '🥤', color: '#17a2b8' },
];