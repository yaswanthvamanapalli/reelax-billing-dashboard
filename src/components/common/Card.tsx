import React from 'react';

export function Card({ className = '', children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`bg-white rounded-2xl border border-border shadow-sm overflow-hidden ${className}`} {...props}>
      {children}
    </div>
  );
}
