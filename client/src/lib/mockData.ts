// todo: remove mock functionality - replace with real API data
import headphonesImg from '@assets/stock_images/modern_electronics_h_4c5ad16a.jpg';
import laptopImg from '@assets/stock_images/laptop_computer_mode_043bad5e.jpg';
import smartphoneImg from '@assets/stock_images/smartphone_mobile_ph_c0f2c437.jpg';
import smartwatchImg from '@assets/stock_images/smartwatch_wearable__88aab5cb.jpg';
import cameraImg from '@assets/stock_images/camera_photography_e_6a5f3900.jpg';
import tabletImg from '@assets/stock_images/tablet_device_ipad_m_66fc2da4.jpg';
import controllerImg from '@assets/stock_images/gaming_controller_co_9ff2c81c.jpg';
import speakerImg from '@assets/stock_images/speaker_bluetooth_au_a7985469.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  brand: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  date: string;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    zipCode: string;
  };
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones Pro',
    price: 149.99,
    originalPrice: 199.99,
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    image: headphonesImg,
    rating: 4.5,
    reviewCount: 128,
    category: 'Audio',
    brand: 'SoundMax',
    stock: 25,
  },
  {
    id: '2',
    name: 'Ultra Slim Laptop',
    price: 999.99,
    description: 'Powerful laptop with 16GB RAM, 512GB SSD, and stunning 14-inch display.',
    image: laptopImg,
    rating: 4.8,
    reviewCount: 256,
    category: 'Computers',
    brand: 'TechPro',
    stock: 15,
  },
  {
    id: '3',
    name: 'Smartphone X12',
    price: 799.99,
    originalPrice: 899.99,
    description: 'Latest flagship smartphone with triple camera system and all-day battery.',
    image: smartphoneImg,
    rating: 4.6,
    reviewCount: 512,
    category: 'Phones',
    brand: 'MobileTech',
    stock: 50,
  },
  {
    id: '4',
    name: 'Smart Watch Elite',
    price: 299.99,
    description: 'Advanced smartwatch with health monitoring and GPS tracking.',
    image: smartwatchImg,
    rating: 4.4,
    reviewCount: 89,
    category: 'Wearables',
    brand: 'FitTech',
    stock: 30,
  },
  {
    id: '5',
    name: 'Digital Camera Pro',
    price: 1299.99,
    originalPrice: 1499.99,
    description: 'Professional mirrorless camera with 4K video and 45MP sensor.',
    image: cameraImg,
    rating: 4.9,
    reviewCount: 67,
    category: 'Cameras',
    brand: 'PhotoMaster',
    stock: 10,
  },
  {
    id: '6',
    name: 'Tablet Pro 12',
    price: 649.99,
    description: 'Versatile tablet with stylus support and detachable keyboard.',
    image: tabletImg,
    rating: 4.3,
    reviewCount: 143,
    category: 'Tablets',
    brand: 'TechPro',
    stock: 20,
  },
  {
    id: '7',
    name: 'Gaming Controller X',
    price: 69.99,
    description: 'Ergonomic wireless gaming controller with haptic feedback.',
    image: controllerImg,
    rating: 4.7,
    reviewCount: 234,
    category: 'Gaming',
    brand: 'GameZone',
    stock: 100,
  },
  {
    id: '8',
    name: 'Bluetooth Speaker Max',
    price: 129.99,
    originalPrice: 159.99,
    description: 'Powerful portable speaker with 360-degree sound and waterproof design.',
    image: speakerImg,
    rating: 4.5,
    reviewCount: 178,
    category: 'Audio',
    brand: 'SoundMax',
    stock: 45,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    items: [
      { product: mockProducts[0], quantity: 1 },
      { product: mockProducts[7], quantity: 2 },
    ],
    total: 409.97,
    status: 'delivered',
    date: '2024-12-05',
    shippingAddress: {
      name: 'John Doe',
      phone: '+1 234 567 8900',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001',
    },
  },
  {
    id: 'ORD-002',
    items: [
      { product: mockProducts[2], quantity: 1 },
    ],
    total: 799.99,
    status: 'shipped',
    date: '2024-12-10',
    shippingAddress: {
      name: 'John Doe',
      phone: '+1 234 567 8900',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001',
    },
  },
  {
    id: 'ORD-003',
    items: [
      { product: mockProducts[3], quantity: 1 },
      { product: mockProducts[6], quantity: 1 },
    ],
    total: 369.98,
    status: 'pending',
    date: '2024-12-12',
    shippingAddress: {
      name: 'John Doe',
      phone: '+1 234 567 8900',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001',
    },
  },
];

export const categories = ['All', 'Audio', 'Computers', 'Phones', 'Wearables', 'Cameras', 'Tablets', 'Gaming'];
