import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils';

export function NeonButton({ children, className, variant = 'primary', ...props }) {
  const baseClasses = "rounded-full px-7 py-3 font-body font-semibold text-[15px] transition-all duration-300 ease-out flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-neon-primary text-background-void hover:bg-neon-lime hover:shadow-[0_0_24px_rgba(0,255,133,0.55),0_4px_16px_rgba(0,0,0,0.3)] hover:-translate-y-0.5",
    ghost: "bg-transparent border border-neon-primary/30 text-text-secondary hover:border-neon-primary hover:text-text-primary",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={cn(baseClasses, variants[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
