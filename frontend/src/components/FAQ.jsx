import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { NeonButton } from './ui/NeonButton';

export function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    { q: "How much will XTech charge?", a: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua." },
    { q: "How can I apply?", a: "You can apply online by clicking the Get Started button and following the simple registration steps." },
    { q: "Are transactions secure?", a: "Yes, we use military-grade encryption and a double-entry ledger system to ensure your funds are always tracked perfectly." },
  ];

  return (
    <section className="py-24 max-w-7xl mx-auto px-10 grid md:grid-cols-[40%_60%] gap-16 items-start">
      {/* Left */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="font-display font-bold text-[38px] text-white leading-tight mb-6">
          We are <br/><span className="text-neon-primary">here to</span> <br/>help you
        </h2>
        <p className="font-body text-text-secondary text-sm leading-[1.7] mb-10 max-w-[300px]">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et.
        </p>
        <NeonButton className="px-8" variant="ghost">Contact Us</NeonButton>
      </motion.div>

      {/* Right (Accordion) */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col"
      >
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div 
              key={idx} 
              className={`border-b border-neon-primary/10 transition-colors ${isOpen ? 'bg-neon-primary/[0.03]' : ''}`}
            >
              <button 
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full py-6 flex items-center justify-between text-left group px-4"
              >
                <span className="font-body font-medium text-[15px] text-white">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-neon-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 px-4 text-text-secondary text-sm font-body leading-[1.7]">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
