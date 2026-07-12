import React from 'react';
import { motion } from 'framer-motion';
import { NeonButton } from './ui/NeonButton';
import { CreditCard } from './ui/CreditCard';
import { Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen pt-[72px] flex items-center justify-center overflow-hidden hero">
      <div className="w-full max-w-7xl px-10 grid md:grid-cols-[55%_45%] gap-8 items-center z-10">
        
        {/* Text Block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="flex flex-col"
        >
          <h1 className="font-display font-extrabold text-7xl text-white leading-[1.1]">
            Banking made <br/>
            <span className="text-neon-primary animate-neon-breathe">simply</span><br/>
            for you.
          </h1>
          <p className="mt-6 text-text-secondary text-base leading-[1.7] max-w-[420px] font-light">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et.
          </p>
          
          <div className="mt-10 flex items-center gap-6">
            <NeonButton className="px-8 py-3.5 text-base">Get started</NeonButton>
          </div>
        </motion.div>

        {/* Floating Cards Visual */}
        <motion.div 
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative h-[500px] flex items-center justify-center"
        >
          {/* Back Card (Gold) */}
          <div className="absolute animate-float" style={{ animationDelay: '0s' }}>
            <div className="transform -rotate-[12deg] translate-x-[30px] translate-y-[10px]">
               <CreditCard variant="gold" number="1234  5678  9000  9090" expiry="12/26" />
            </div>
          </div>
          
          {/* Front Card (Silver) */}
          <div className="absolute animate-float" style={{ animationDelay: '-2s' }}>
            <div className="transform rotate-[6deg] -translate-x-[20px] -translate-y-[20px]">
               <CreditCard variant="silver" number="1234  5678  9000  9090" expiry="05/28" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
