import { PRODUCTS } from '../constants';
import { ShoppingCart, Tag, Filter } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Yoga', 'Meditation', 'Aromatherapy', 'Healing'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-serif font-bold text-slate-900">Wellness Boutique</h1>
          <p className="text-slate-600">Curated tools for your spiritual and physical practice.</p>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-purple-600 text-white shadow-lg' 
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-purple-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <motion.div
            layout
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group bg-white rounded-3xl border border-slate-100 p-4 hover:shadow-xl transition-all"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-4 relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
              />
              <div className="absolute top-3 right-3">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1 shadow-sm">
                  <Tag size={10} />
                  {product.category}
                </span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 text-lg">{product.name}</h3>
              <p className="text-sm text-slate-500 line-clamp-2">{product.description}</p>
              <div className="pt-4 flex items-center justify-between">
                <span className="text-2xl font-serif font-bold text-slate-900">${product.price}</span>
                <button 
                  className="bg-slate-900 text-white p-3 rounded-xl hover:bg-purple-600 transition-colors shadow-lg shadow-slate-100"
                  onClick={() => alert('Added to cart (Demo)')}
                >
                  <ShoppingCart size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
