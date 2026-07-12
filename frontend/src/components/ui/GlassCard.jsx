import React from 'react';
import { cn } from '../../utils';

export function GlassCard({ children, className, ...props }) {
  return (
    <div
      className={cn("glass-card", className)}
      {...props}
    >
      {children}
    </div>
  );
}
