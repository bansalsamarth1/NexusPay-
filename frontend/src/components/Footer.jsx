import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-neon-primary/10 bg-background-void pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-10">
        <div className="flex items-center justify-between mb-10">
          <div className="font-display font-bold text-2xl flex items-center gap-1">
            <span className="text-neon-primary">{'>'}</span>
            <span className="text-white">XTech</span>
          </div>
          <a href="#" className="font-body text-text-muted hover:text-neon-primary transition-colors text-sm">
            About
          </a>
        </div>
        <div className="text-center font-body text-[12px] text-text-muted">
          © 2026 XTech Banking Ledger. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
