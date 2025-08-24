import kurta1 from '@/assets/kurta-1.jpg';
import jacket1 from '@/assets/jacket-1.jpg';
import dress1 from '@/assets/dress-1.jpg';
import shirt1 from '@/assets/shirt-1.jpg';
import bag1 from '@/assets/bag-1.jpg';
import shoes1 from '@/assets/shoes-1.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  subCategory: string;
  description: string;
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  isNew?: boolean;
  discount?: number;
}

export const categories = [
  { id: 'men', name: 'Men', icon: '👔' },
  { id: 'women', name: 'Women', icon: '👗' },
  { id: 'kids', name: 'Kids', icon: '🧸' },
  { id: 'accessories', name: 'Accessories', icon: '👜' },
  { id: 'footwear', name: 'Footwear', icon: '👟' },
];

export const products: Product[] = [
  // Women's Ethnic Wear
  {
    id: '1',
    name: 'Elegant Pink Kurta Set',
    price: 2499,
    originalPrice: 3999,
    image: kurta1,
    category: 'women',
    subCategory: 'ethnic',
    description: 'Beautiful pink kurta set with intricate gold embroidery, perfect for festive occasions.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Blue', 'Green'],
    rating: 4.5,
    reviews: 234,
    inStock: true,
    isNew: true,
    discount: 37
  },
  {
    id: '2',
    name: 'Traditional Silk Saree',
    price: 5499,
    originalPrice: 7999,
    image: dress1,
    category: 'women',
    subCategory: 'ethnic',
    description: 'Pure silk saree with traditional motifs and golden border.',
    sizes: ['Free Size'],
    colors: ['Red', 'Blue', 'Green', 'Purple'],
    rating: 4.7,
    reviews: 189,
    inStock: true,
    discount: 31
  },
  {
    id: '3',
    name: 'Designer Anarkali Suit',
    price: 3299,
    originalPrice: 4999,
    image: kurta1,
    category: 'women',
    subCategory: 'ethnic',
    description: 'Flowing anarkali suit with mirror work and elegant design.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Yellow', 'White'],
    rating: 4.4,
    reviews: 156,
    inStock: true,
    discount: 34
  },
  
  // Men's Formal Wear
  {
    id: '4',
    name: 'Premium Black Formal Shirt',
    price: 1299,
    originalPrice: 1999,
    image: shirt1,
    category: 'men',
    subCategory: 'formal',
    description: 'Premium cotton formal shirt, perfect for office and business meetings.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Blue', 'Gray'],
    rating: 4.3,
    reviews: 312,
    inStock: true,
    discount: 35
  },
  {
    id: '5',
    name: 'Navy Denim Jacket',
    price: 2199,
    originalPrice: 3299,
    image: jacket1,
    category: 'men',
    subCategory: 'casual',
    description: 'Stylish navy denim jacket with modern fit and comfortable fabric.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Black', 'Blue'],
    rating: 4.6,
    reviews: 98,
    inStock: true,
    isNew: true,
    discount: 33
  },

  // Accessories
  {
    id: '6',
    name: 'Designer Leather Handbag',
    price: 3999,
    originalPrice: 5999,
    image: bag1,
    category: 'accessories',
    subCategory: 'bags',
    description: 'Premium leather handbag with multiple compartments and elegant design.',
    sizes: ['Free Size'],
    colors: ['Burgundy', 'Black', 'Brown'],
    rating: 4.5,
    reviews: 145,
    inStock: true,
    discount: 33
  },

  // Footwear
  {
    id: '7',
    name: 'Casual White Sneakers',
    price: 2999,
    originalPrice: 4299,
    image: shoes1,
    category: 'footwear',
    subCategory: 'casual',
    description: 'Comfortable white sneakers with premium cushioning and modern design.',
    sizes: ['6', '7', '8', '9', '10', '11'],
    colors: ['White', 'Black', 'Gray'],
    rating: 4.4,
    reviews: 267,
    inStock: true,
    discount: 30
  },

  // Continue with more products...
  {
    id: '8',
    name: 'Floral Maxi Dress',
    price: 1899,
    originalPrice: 2999,
    image: dress1,
    category: 'women',
    subCategory: 'western',
    description: 'Beautiful floral maxi dress perfect for summer occasions.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Floral Pink', 'Floral Blue', 'Floral Green'],
    rating: 4.2,
    reviews: 89,
    inStock: true,
    discount: 37
  },

  // Add 42+ more products to reach 50+ total
  ...Array.from({ length: 42 }, (_, i) => ({
    id: `${i + 9}`,
    name: `Fashion Item ${i + 9}`,
    price: Math.floor(Math.random() * 4000) + 1000,
    originalPrice: Math.floor(Math.random() * 2000) + 3000,
    image: [kurta1, jacket1, dress1, shirt1, bag1, shoes1][i % 6],
    category: ['men', 'women', 'kids', 'accessories', 'footwear'][i % 5],
    subCategory: ['ethnic', 'western', 'casual', 'formal', 'party'][i % 5],
    description: `High-quality fashion item with premium materials and excellent craftsmanship. Item ${i + 9}.`,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Red', 'Blue', 'Green', 'Black', 'White'],
    rating: 3.5 + Math.random() * 1.5,
    reviews: Math.floor(Math.random() * 300) + 50,
    inStock: Math.random() > 0.1,
    isNew: Math.random() > 0.8,
    discount: Math.floor(Math.random() * 40) + 10
  }))
];

export const getProductsByCategory = (category: string) => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string) => {
  return products.find(product => product.id === id);
};

export const getFeaturedProducts = () => {
  return products.filter(product => product.isNew || product.discount >= 30).slice(0, 8);
};