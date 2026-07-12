import React from 'react';
import { cn } from '../../utils';

export function CreditCard({ variant = 'silver', number, expiry, brand = "VISA", className }) {
  const gradients = {
    silver: "bg-gradient-to-br from-gray-300 via-gray-100 to-gray-400 text-gray-800",
    gold: "bg-gradient-to-br from-yellow-600 via-yellow-400 to-yellow-700 text-yellow-900",
    dark: "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-slate-300"
  };

  return (
    <div className={cn("credit-card border border-white/20 shadow-2xl", gradients[variant], className)}>
      <div className="card-chip"></div>
      <div className="card-number font-bold text-current">{number || "1234  5678  9000  0000"}</div>
      <div className="card-footer text-current">
        <div className="card-expiry font-mono font-bold text-sm tracking-widest">{expiry || "05/28"}</div>
        <div className="card-brand">{brand}</div>
      </div>
    </div>
  );
}
