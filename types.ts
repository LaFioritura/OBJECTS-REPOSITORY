export interface Product {
  id: string;
  name: string;
  description: string;
  materials: string[];
  price: number;
  variants: string[];
  sku: string;
  availability: 'Disponibile' | 'Edizione Limitata' | 'Esaurito' | 'In Stock' | 'Limited' | 'Sold Out';
  images: string[];
  tags: string[];
  collection: string;
  category: 'Bags' | 'Eyewear' | 'Jackets' | 'Shoes' | 'Accessories';
  stock: number;
  sales: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface EditorialPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}

export type MembershipTier = 'NEBULA' | 'OBSIDIAN' | 'CHROME' | 'MATTER';

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Archived';
  pointsEarned: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  tier: MembershipTier;
  points: number;
  purchaseHistory: Order[];
  joinedDate: string;
  isAdmin?: boolean;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointCost: number;
  discountValue: number;
  type: 'percentage' | 'fixed';
}

export interface SalesData {
  date: string;
  revenue: number;
  orders: number;
}

export interface DiscountCode {
  code: string;
  percentage: number;
  isActive: boolean;
}
