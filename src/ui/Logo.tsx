import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = 'h-8 w-auto' }) => (
  <div className={`flex items-center gap-2 font-semibold text-white ${className}`}>
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-brand-400 via-indigo-400 to-fuchsia-400 text-slate-900 font-bold">G</span>
    <span className="tracking-tight">Game MVP</span>
  </div>
);
