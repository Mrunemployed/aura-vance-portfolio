import { motion } from 'motion/react';
import { Camera, Map, Edit3, Image } from 'lucide-react';

const STEPS = [
  {
    icon: Map,
    title: 'Discovery',
    desc: 'We begin with conceptual mapping, identifying the core narrative of your project.'
  },
  {
    icon: Camera,
    title: 'The Session',
    desc: 'A synchronized dance between light and subject. We shoot for the feeling, not the frame.'
  },
  {
    icon: Edit3,
    title: 'Refinement',
    desc: 'Each image undergoes a bespoke grading process to enhance its atmospheric depth.'
  },
  {
    icon: Image,
    title: 'Delivery',
    desc: 'Final high-resolution gallery delivered via private digital archive within 14 days.'
  }
];

export default function Process() {
  return (
    <section className="py-32 px-6 bg-aura-bg border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-[10px] uppercase tracking-[0.5em] text-aura-subtle block mb-4">How we work</span>
          <h2 className="title-lg !text-5xl md:!text-8xl">Creative <span className="italic opacity-50">Workflow</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1">
          {STEPS.map((step, idx) => (
            <motion.div 
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="p-12 border border-white/5 hover:bg-white/[0.02] transition-colors group relative"
            >
              <div className="text-aura-subtle mb-8 flex justify-between items-start">
                <step.icon size={32} strokeWidth={1} />
                <span className="text-4xl font-display opacity-10 group-hover:opacity-100 transition-opacity">0{idx + 1}</span>
              </div>
              <h3 className="font-display text-2xl font-bold mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-aura-subtle text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
