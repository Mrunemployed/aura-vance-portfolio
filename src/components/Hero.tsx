import { motion } from 'motion/react';
import { ARTIST_BIO } from '../constants';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden px-6">
      {/* Background Media */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 2, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=90&w=1920" 
          alt="Atmospheric Landscape"
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-aura-bg via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col gap-4"
        >
          <div className="flex items-center gap-4 overflow-hidden h-6">
            <motion.span 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-aura-subtle uppercase tracking-[0.3em] font-medium text-xs whitespace-nowrap"
            >
              {ARTIST_BIO.role}
            </motion.span>
            <div className="h-[1px] w-20 bg-white/20" />
            <span className="text-[10px] text-white/40 uppercase tracking-widest">Global Commission Active</span>
          </div>
          
          <h1 className="title-lg !text-5xl sm:!text-7xl md:!text-9xl lg:!text-[12rem]">
            {ARTIST_BIO.name.split(' ')[0]}
            <span className="italic opacity-30 block md:inline font-light ml-0 md:ml-8">{ARTIST_BIO.name.split(' ')[1]}</span>
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-end justify-start gap-8 mt-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5 }}
              className="flex gap-4"
            >
              <a href="#gallery" className="px-8 py-4 bg-white text-aura-bg rounded-full font-bold uppercase text-xs tracking-widest hover:bg-aura-subtle transition-all">
                Explore Work
              </a>
              <a href="#contact" className="px-8 py-4 glass rounded-full font-bold uppercase text-xs tracking-widest hover:bg-white hover:text-aura-bg transition-all">
                Start Project
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Cinematic Marquee */}
      <div className="absolute bottom-24 left-0 w-full overflow-hidden border-y border-white/5 py-4 pointer-events-none">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 items-center opacity-20"
        >
          {Array(10).fill(['EDITORIAL', 'ARCHITECTURE', 'FINE ART', 'COMMISSION']).flat().map((text, i) => (
            <span key={i} className="text-4xl font-display uppercase tracking-tighter">{text}</span>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest opacity-40">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative">
          <motion.div 
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-4 bg-white" 
          />
        </div>
      </motion.div>
    </section>
  );
}
