import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { NeonButton } from './ui/NeonButton';

export function Navbar() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 h-[72px] z-50 flex items-center justify-center border-b border-neon-primary/10 bg-background-void/75 backdrop-blur-[20px] shadow-[0_1px_30px_rgba(0,255,133,0.05)] px-10"
    >
      <div className="w-full max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="font-display font-bold text-2xl flex items-center gap-1">
          <span className="text-neon-primary">{'>'}</span>
          <span className="text-white">XTech</span>
        </Link>

        {/* Links */}
        {!isAuthPage && (
          <div className="hidden md:flex items-center gap-8 text-text-secondary text-sm">
            {['About', 'Services', 'Contact Us'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="relative group transition-colors hover:text-neon-primary"
              >
                {item}
                <span className="absolute -bottom-1 left-1/2 w-0 h-[2px] bg-neon-primary transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
              </a>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link to="/login">
            <NeonButton variant="ghost" className="px-5 py-2 text-sm border-neon-primary/30">Login</NeonButton>
          </Link>
          <Link to="/register">
            <NeonButton className="px-5 py-2 text-sm rounded-lg">Sign Up</NeonButton>
          </Link>
        </div>

      </div>
    </motion.nav>
  );
}
