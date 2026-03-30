import React from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from './constants';
import { ProductCard, GlitchText, SectionHeader } from './components/UI';
import { Product } from './types';
import { Search } from 'lucide-react';

export const CatalogPage = ({ onAddToCart, onSelectProduct }: { onAddToCart: (p: Product) => void, onSelectProduct: (p: Product) => void }) => {
  const categories = ['All', 'Bags', 'Eyewear', 'Jackets', 'Shoes'];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="container mx-auto px-6 py-16 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <SectionHeader 
              number="01"
              title="COLLECTION"
              subtitle="ARCHIVE // V.01"
            />
          </motion.div>
          
          <div className="flex flex-wrap gap-8 items-center">
            <div className="flex items-center gap-4 mr-8 opacity-40 hover:opacity-100 transition-opacity cursor-pointer group">
              <Search size={14} className="group-hover:scale-110 transition-transform" />
              <span className="font-mono text-[10px] uppercase tracking-widest">Search</span>
            </div>
            <div className="flex flex-wrap gap-6">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-mono text-[10px] uppercase tracking-widest transition-all relative py-2 px-4 rounded-full border ${activeCategory === cat ? 'bg-brand-ink text-brand-bg border-brand-ink' : 'opacity-40 hover:opacity-100 border-transparent hover:border-brand-border'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {filteredProducts.map((product, idx) => (
            <motion.div 
              key={product.id} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => onSelectProduct(product)}
            >
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-48 text-center">
            <p className="font-mono text-sm opacity-30 uppercase tracking-[0.5em]">No objects found in this archive.</p>
          </div>
        )}
      </div>
    </div>
  );
};
