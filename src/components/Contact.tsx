import { motion } from 'motion/react';
import { Send, MapPin, Mail, Instagram, Twitter } from 'lucide-react';
import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-aura-bg">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        {/* Info */}
        <div className="lg:w-1/3">
          <h2 className="title-lg !text-6xl md:!text-8xl mb-8">Let's <span className="italic opacity-50">Create</span></h2>
          <p className="text-aura-subtle mb-12 text-lg">Currently accepting new commissions and editorial sessions for late 2026.</p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-aura-bg transition-all">
                <Mail size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase text-aura-subtle block">Email</span>
                <span className="font-medium">studio@auravance.art</span>
              </div>
            </div>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 glass rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-aura-bg transition-all">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase text-aura-subtle block">Studio</span>
                <span className="font-medium">Brooklyn, NY / Global</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-aura-bg transition-all shrink-0">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-aura-bg transition-all shrink-0">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="lg:w-2/3 glass p-10 md:p-16 rounded-[40px]">
          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-full flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="w-20 h-20 bg-white text-aura-bg rounded-full flex items-center justify-center mb-4">
                <Send size={32} />
              </div>
              <h3 className="text-3xl font-display font-medium">Message Sent</h3>
              <p className="text-aura-subtle max-w-sm">Thank you for reaching out. Aura will review your request and respond within 48 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-aura-subtle ml-4">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-white transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-aura-subtle ml-4">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-white transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-aura-subtle ml-4">Project Brief</label>
                  <textarea 
                    required
                    rows={6}
                    placeholder="Tell me about your vision..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 focus:outline-none focus:border-white transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
              </div>
              <button 
                type="submit"
                className="w-full bg-white text-aura-bg font-bold py-6 rounded-2xl hover:bg-aura-subtle transition-all flex items-center justify-center gap-2 group"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
