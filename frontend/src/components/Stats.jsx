import React from 'react';
import { motion } from 'framer-motion';

export function Stats() {
  const stats = [
    { value: '200K+', label: 'Business using XTech' },
    { value: '20M+', label: 'Transactions processed' },
    { value: '20%+', label: 'Online users transaction' },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="w-full border-y border-neon-primary/10 bg-neon-primary/[0.03] py-10"
    >
      <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neon-primary/10">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center py-6 md:py-0 text-center">
            <h2 className="font-display font-extrabold text-5xl text-neon-primary drop-shadow-[0_0_15px_rgba(0,255,133,0.3)]">
              {stat.value}
            </h2>
            <p className="mt-2 text-text-muted text-[13px] uppercase tracking-[0.08em] font-body">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
