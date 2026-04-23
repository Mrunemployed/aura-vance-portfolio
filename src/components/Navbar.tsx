import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Camera, Palette, Mail } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Gallery', href: '#gallery', icon: Camera },
    { name: 'Services', href: '#services', icon: Palette },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="pointer-events-auto"
      >
        <a href="#" className="font-display text-2xl font-bold tracking-tighter mix-blend-difference">
          AV.Portfolio
        </a>
      </motion.div>

      <div className="flex items-center gap-4 pointer-events-auto">
        <div className="hidden md:flex glass px-6 py-3 rounded-full gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-aura-subtle transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden glass p-3 rounded-full"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-aura-bg/95 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-12 pointer-events-auto md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-display text-5xl hover:italic transition-all"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
