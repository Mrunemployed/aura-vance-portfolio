import { motion } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

const STUDIO_IMAGES = [
  'https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1493867338181-290078d8a575?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1452721226468-f9c903105f30?auto=format&fit=crop&q=80&w=800'
];

export default function StudioCarousel() {
  const [width, setWidth] = useState(0);
  const carousel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (carousel.current) {
      setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  return (
    <section className="py-32 px-6 bg-white text-aura-bg overflow-hidden cursor-grab active:cursor-grabbing">
      <div className="max-w-7xl mx-auto mb-16">
        <span className="text-[10px] uppercase tracking-[0.5em] opacity-50 block mb-4">Behind the Scenes</span>
        <h2 className="title-lg !text-5xl md:!text-8xl text-aura-bg">Studio <span className="italic opacity-30">Journal</span></h2>
      </div>

      <motion.div ref={carousel} className="carousel overflow-hidden">
        <motion.div 
          drag="x" 
          dragConstraints={{ right: 0, left: -width }}
          className="flex gap-8"
        >
          {STUDIO_IMAGES.map((img, i) => (
            <motion.div 
              key={i} 
              className="min-w-[300px] md:min-w-[500px] aspect-video overflow-hidden rounded-3xl bg-neutral-200"
            >
              <img 
                src={img} 
                alt="Studio setup" 
                className="w-full h-full object-cover pointer-events-none grayscale hover:grayscale-0 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
      
      <div className="max-w-7xl mx-auto mt-12 flex justify-between items-center text-xs uppercase tracking-widest opacity-40">
        <span>Drag to explore studio life</span>
        <span>Aura Vance © 2026</span>
      </div>
    </section>
  );
}
