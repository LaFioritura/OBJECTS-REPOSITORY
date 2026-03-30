import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Order, MembershipTier, Reward, CartItem, Product, SalesData, DiscountCode } from '../types';
import { PRODUCTS } from '../constants';

interface UserContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  addOrder: (items: CartItem[], total: number) => void;
  redeemReward: (reward: Reward) => void;
  inventory: Product[];
  salesData: SalesData[];
  discountCodes: DiscountCode[];
  updateStock: (productId: string, newStock: number) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const MOCK_SALES: SalesData[] = [
  { date: '2026.03.12', revenue: 4500, orders: 12 },
  { date: '2026.03.13', revenue: 3200, orders: 8 },
  { date: '2026.03.14', revenue: 5600, orders: 15 },
  { date: '2026.03.15', revenue: 7800, orders: 20 },
  { date: '2026.03.16', revenue: 4100, orders: 10 },
  { date: '2026.03.17', revenue: 6200, orders: 18 },
  { date: '2026.03.18', revenue: 5100, orders: 14 },
];

const MOCK_DISCOUNTS: DiscountCode[] = [
  { code: 'VOID10', percentage: 10, isActive: true },
  { code: 'MATTER20', percentage: 20, isActive: true },
  { code: 'ATELIER50', percentage: 50, isActive: false },
];

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [inventory, setInventory] = useState<Product[]>([]);
  const [salesData] = useState<SalesData[]>(MOCK_SALES);
  const [discountCodes] = useState<DiscountCode[]>(MOCK_DISCOUNTS);

  // Initial mock login
  useEffect(() => {
    const savedUser = localStorage.getItem('objects_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      // Auto-login with mock data for demo
      const mockUser: User = {
        id: 'USR-001',
        name: 'CANDY BAM',
        email: 'candybam.AA@gmail.com',
        tier: 'OBSIDIAN',
        points: 1250,
        joinedDate: '2025.10.12',
        isAdmin: true, // Mock user is admin for demo
        purchaseHistory: [
          {
            id: 'ORD-9921',
            date: '2026.01.15',
            total: 1850,
            status: 'Delivered',
            pointsEarned: 185,
            items: []
          }
        ]
      };
      setUser(mockUser);
      localStorage.setItem('objects_user', JSON.stringify(mockUser));
    }

    // Initialize inventory
    const initialInventory = PRODUCTS.map(p => ({
      ...p,
      stock: Math.floor(Math.random() * 50) + 10,
      sales: Math.floor(Math.random() * 100)
    }));
    setInventory(initialInventory);
  }, []);

  const login = (email: string) => {
    const newUser: User = {
      id: 'USR-' + Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0].toUpperCase(),
      email,
      tier: 'NEBULA',
      points: 0,
      joinedDate: new Date().toISOString().split('T')[0].replace(/-/g, '.'),
      purchaseHistory: [],
      isAdmin: email.includes('admin') // Simple check for demo
    };
    setUser(newUser);
    localStorage.setItem('objects_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('objects_user');
  };

  const addOrder = (items: CartItem[], total: number) => {
    if (!user) return;
    
    const pointsEarned = Math.floor(total * 0.1);
    const newOrder: Order = {
      id: 'ORD-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      date: new Date().toISOString().split('T')[0].replace(/-/g, '.'),
      items,
      total,
      status: 'Processing',
      pointsEarned
    };

    const updatedUser: User = {
      ...user,
      points: user.points + pointsEarned,
      purchaseHistory: [newOrder, ...user.purchaseHistory]
    };

    // Update tier
    if (updatedUser.points > 5000) updatedUser.tier = 'MATTER';
    else if (updatedUser.points > 2500) updatedUser.tier = 'CHROME';
    else if (updatedUser.points > 1000) updatedUser.tier = 'OBSIDIAN';

    setUser(updatedUser);
    localStorage.setItem('objects_user', JSON.stringify(updatedUser));

    // Update inventory
    setInventory(prev => prev.map(p => {
      const orderItem = items.find(item => item.product.id === p.id);
      if (orderItem) {
        return { ...p, stock: p.stock - orderItem.quantity, sales: p.sales + orderItem.quantity };
      }
      return p;
    }));
  };

  const redeemReward = (reward: Reward) => {
    if (!user || user.points < reward.pointCost) return;

    const updatedUser: User = {
      ...user,
      points: user.points - reward.pointCost
    };
    setUser(updatedUser);
    localStorage.setItem('objects_user', JSON.stringify(updatedUser));
  };

  const updateStock = (productId: string, newStock: number) => {
    setInventory(prev => prev.map(p => p.id === productId ? { ...p, stock: newStock } : p));
  };

  return (
    <UserContext.Provider value={{ 
      user, 
      login, 
      logout, 
      addOrder, 
      redeemReward, 
      inventory, 
      salesData, 
      discountCodes,
      updateStock 
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
