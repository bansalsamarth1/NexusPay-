import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Smartphone, ShieldCheck } from 'lucide-react';

export function Features() {
  const features = [
    { icon: RefreshCw, label: "Fast & Reliable" },
    { icon: Smartphone, label: "Mobile First" },
    { icon: ShieldCheck, label: "Secure Transactions" },
  ];

  return (
    <section className="py-32 w-full flex flex-col items-center justify-center">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display font-bold text-[42px] text-neon-primary animate-neon-breathe"
      >
        Best in All.
      </motion.h2>

      <div className="mt-20 flex flex-col md:flex-row gap-20 items-center justify-center">
        {features.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="flex flex-col items-center gap-4 group cursor-pointer"
          >
            <div className="w-16 h-16 rounded-full bg-neon-primary/10 border border-neon-primary/20 backdrop-blur-[10px] flex items-center justify-center group-hover:border-neon-primary/60 group-hover:shadow-[0_0_30px_rgba(0,255,133,0.2)] group-hover:scale-105 transition-all duration-300">
              <item.icon className="w-8 h-8 text-neon-primary group-hover:animate-pulse" />
            </div>
            <p className="font-medium text-sm text-text-secondary">{item.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
