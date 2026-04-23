import { motion } from 'motion/react';

import { ARTIST_BIO } from '../constants';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-white text-aura-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <motion.img 
              initial={{ scale: 1.25 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1200" 
              alt="Aura Vance at work"
              className="w-full h-full object-cover transition-all"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-8 left-8 glass !bg-black/20 px-6 py-3 rounded-full text-white text-xs uppercase tracking-widest backdrop-blur-md">
              Established 2018
            </div>
          </div>

          <div className="space-y-10">
            <header>
              <span className="text-[10px] uppercase tracking-[0.4em] opacity-50 block mb-4">The Visionary</span>
              <h2 className="font-display text-6xl md:text-8xl leading-none tracking-tighter uppercase">
                The <span className="italic">Perspective</span> Behind the Lens
              </h2>
            </header>

            <div className="space-y-6 text-lg leading-relaxed opacity-80">
              <div className="border-l-2 border-aura-bg/20 pl-8 py-2 my-8 italic font-light text-2xl">
                "{ARTIST_BIO.philosophy}"
              </div>
              <p>
                My journey began not with a camera, but with a fascination for how light interacts with heavy, concrete structures. I spent years studying architecture before realizing my true medium was the transient moment where shadow defines form.
              </p>
              <p>
                Today, I collaborate with brands and individuals who seek more than just documentation. We strive for cinematic immortality—capturing the raw, unscripted essence of a space or a soul.
              </p>
            </div>

            <div className="pt-8 grid grid-cols-2 gap-8 border-t border-aura-bg/10">
              <div>
                <span className="text-4xl font-display font-bold">12+</span>
                <span className="block text-[10px] uppercase tracking-widest opacity-50 mt-2">Solo Exhibitions</span>
              </div>
              <div>
                <span className="text-4xl font-display font-bold">450+</span>
                <span className="block text-[10px] uppercase tracking-widest opacity-50 mt-2">Commissions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
