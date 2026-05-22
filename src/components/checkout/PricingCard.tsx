import React from 'react';
import { useToast } from '../../context/ToastContext';

export function PricingCard() {
  const { showToast } = useToast();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-1">SELECTED PLAN</span>
          <h3 className="text-xl font-bold">Startup</h3>
        </div>
        <div className="bg-accent/10 text-accent text-[10px] font-bold px-2 py-1 rounded">BEST VALUE</div>
      </div>
      
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-2xl font-bold text-text-primary">₹4,999</span>
        <span className="text-sm text-text-secondary">/month</span>
      </div>

      <ul className="text-sm text-text-secondary space-y-2 mb-4">
        <li className="flex items-center gap-2">
          <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
          5,000 Credits Included
        </li>
      </ul>

      <button 
        onClick={() => showToast('Redirecting to pricing plans...')}
        className="w-full py-2 bg-gray-50 border border-border text-xs font-bold rounded-lg hover:bg-gray-100 uppercase tracking-wider transition-colors text-text-primary"
      >
        Change Plan
      </button>
    </div>
  );
}
