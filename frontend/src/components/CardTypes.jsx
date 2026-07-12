import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './ui/GlassCard';
import { NeonButton } from './ui/NeonButton';

export function CardTypes() {
  const cards = [
    { variant: 'silver', title: 'Silver Card' },
    { variant: 'gold', title: 'Gold Card' },
    { variant: 'dark', title: 'Platinum Card' },
  ];

  const gradients = {
    silver: "bg-gradient-to-br from-gray-300 via-gray-100 to-gray-400 text-gray-800",
    gold: "bg-gradient-to-br from-yellow-600 via-yellow-400 to-yellow-700 text-yellow-900",
    dark: "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-slate-300"
  };

  return (
    <section className="py-24 max-w-7xl mx-auto px-10 flex flex-col items-end">
      <motion.h2 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="font-display font-bold text-[42px] text-neon-primary mb-16 text-right"
      >
        Card Type.
      </motion.h2>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
          >
            <GlassCard className="p-7 flex flex-col items-center text-center">
              {/* Mini Credit Card Visual */}
              <div className={`w-[140px] h-[90px] rounded-lg shadow-xl relative p-3 flex flex-col justify-between border border-white/20 mb-8 ${gradients[card.variant]}`}>
                 <div className="w-6 h-4 rounded-sm bg-gradient-to-br from-yellow-500 to-yellow-600 border border-black/20"></div>
                 <div className="text-[10px] font-mono tracking-widest text-black/60 text-left">•••• ••••</div>
                 <div className="text-right font-serif font-black italic text-black/60 text-sm tracking-tighter">VISA</div>
              </div>

              <h3 className="font-display font-semibold text-[18px] text-neon-primary mb-3">{card.title}</h3>
              <p className="font-body text-[13px] text-text-secondary leading-relaxed mb-6">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
              </p>
              
              <NeonButton className="w-full py-2.5 text-sm">View More</NeonButton>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
