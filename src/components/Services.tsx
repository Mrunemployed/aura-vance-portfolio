import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../constants';

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-aura-subtle block mb-4">Invest in Art</span>
          <h2 className="title-lg !text-5xl md:!text-7xl">Services & <span className="italic opacity-50">Pricing</span></h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glass p-12 rounded-3xl flex flex-col justify-between group hover:bg-white/10 transition-colors"
            >
              <div>
                <span className="text-xs uppercase tracking-widest text-aura-subtle">{service.tier}</span>
                <h3 className="font-display text-3xl font-bold mt-4 mb-2">{service.title}</h3>
                <div className="text-5xl font-display font-light mb-8">{service.price}</div>
                
                <ul className="space-y-4 mb-12">
                  {service.features.map(feature => (
                    <li key={feature} className="flex gap-3 text-sm text-aura-subtle">
                      <Check size={16} className="text-white shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full flex items-center justify-between group-hover:gap-4 transition-all py-4 border-b border-white/20 font-medium hover:border-white">
                Book Consultation
                <ArrowRight size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
