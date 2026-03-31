/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header, Footer, CookieBanner, CustomCursor, CartDrawer } from './components/UI';
import { HomePage } from './Home';
import { MethodPage } from './Method';
import { CatalogPage } from './Catalog';
import { ProductDetailPage } from './ProductDetail';
import { CartPage } from './Cart';
import { ProfilePage } from './Profile';
import { MembershipPage } from './Membership';
import { AccessPage } from './Access';
import { GovernancePage } from './Governance';
import { Product, CartItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from './constants';
import { UserProvider } from './services/UserContext';
import { SpeedInsights } from '@vercel/speed-insights/react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activePage, setActivePage] = useState<'home' | 'catalog' | 'method' | 'product-detail' | 'cart' | 'profile' | 'membership' | 'access' | 'atelier-control'>('access');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActivePage('product-detail');
    window.scrollTo(0, 0);
  };

  const navigateTo = (page: any) => {
    if (typeof page === 'string') {
      setActivePage(page as any);
    } else if (page && page.name === 'product') {
      const product = PRODUCTS.find(p => p.id === page.id);
      if (product) {
        setSelectedProduct(product);
        setActivePage('product-detail');
      }
    }
    window.scrollTo(0, 0);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const showGlobalUI = activePage !== 'access' && activePage !== 'atelier-control';

  return (
    <UserProvider>
      <div className="min-h-screen bg-brand-bg text-brand-ink selection:bg-brand-ink selection:text-brand-bg overflow-x-hidden">
        <CustomCursor />
        {showGlobalUI && (
          <Header 
            cartCount={cartCount} 
            onNavigate={navigateTo} 
            onOpenCart={() => setIsCartOpen(true)} 
          />
        )}
        
        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onClearCart={clearCart}
        />

        <main className={showGlobalUI ? (activePage === 'home' ? 'pt-0' : 'pt-24') : ''}>
          <AnimatePresence mode="wait">
            {activePage === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <HomePage onAddToCart={handleAddToCart} onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'catalog' && (
              <motion.div
                key="catalog"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
              >
                <CatalogPage onAddToCart={handleAddToCart} onSelectProduct={handleSelectProduct} />
              </motion.div>
            )}

            {activePage === 'product-detail' && selectedProduct && (
              <motion.div
                key="product-detail"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5 }}
              >
                <ProductDetailPage 
                  product={selectedProduct} 
                  onAddToCart={handleAddToCart} 
                  onBack={() => navigateTo('catalog')} 
                />
              </motion.div>
            )}

            {activePage === 'cart' && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <CartPage 
                  cart={cart} 
                  onRemoveFromCart={(index) => removeFromCart(cart[index].product.id)} 
                  onClearCart={clearCart} 
                  onBack={() => navigateTo('catalog')} 
                />
              </motion.div>
            )}

            {activePage === 'method' && (
              <motion.div
                key="method"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <MethodPage />
              </motion.div>
            )}

            {activePage === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <ProfilePage onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'membership' && (
              <motion.div
                key="membership"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <MembershipPage />
              </motion.div>
            )}

            {activePage === 'access' && (
              <motion.div
                key="access"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AccessPage onNavigate={navigateTo} />
              </motion.div>
            )}

            {activePage === 'atelier-control' && (
              <motion.div
                key="atelier-control"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <GovernancePage onLogout={() => navigateTo('access')} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {showGlobalUI && <Footer />}
        <CookieBanner />
        <SpeedInsights />
      </div>
    </UserProvider>
  );
}

