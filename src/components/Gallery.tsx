import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';

const CATEGORIES = ['All', 'Nature', 'Portraits', 'Architecture', 'Abstract'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-32 px-6 bg-aura-bg">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <h2 className="font-display text-5xl md:text-7xl uppercase mb-4 tracking-tighter">Selected <span className="italic opacity-50">Works</span></h2>
            <p className="text-aura-subtle">A curated collection of visual stories capturing the transient nature of light and the permanence of form.</p>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === cat ? 'bg-white text-aura-bg' : 'border border-white/10 hover:bg-white/5 text-aura-subtle'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors"
              >
                <img 
                  src={item.url} 
                  alt={item.title}
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-aura-bg/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-8 flex flex-col justify-end">
                  <span className="text-xs uppercase tracking-widest text-white/60 mb-2">{item.category}</span>
                  <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                  <p className="text-sm text-white/60 mt-2 line-clamp-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
