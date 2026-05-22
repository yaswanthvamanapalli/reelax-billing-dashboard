import React from 'react';
import { Card } from '../common/Card';
import { useToast } from '../../context/ToastContext';

export function WalletCard() {
  const { showToast } = useToast();

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/><path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/></svg>
          </div>
          <div>
            <span className="text-sm font-semibold text-text-primary">Wallet Balance</span>
            <p className="text-xs text-text-secondary">₹500.00 available</p>
          </div>
        </div>
        <button 
          onClick={() => showToast('Wallet balance applied!')}
          className="bg-text-primary text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
        >
          Apply
        </button>
      </div>
    </Card>
  );
}
