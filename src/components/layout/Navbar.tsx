import React from 'react';
import { Search, Plus } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export function Navbar() {
  const { showToast } = useToast();

  return (
    <nav className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-border bg-white px-4 md:px-8">
      {/* Left section: Logo & Search */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 text-primary font-bold text-2xl cursor-pointer">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span>NexusPay</span>
        </div>
        <div className="relative hidden w-64 md:block">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
            <Search className="h-4 w-4 text-text-muted" />
          </div>
          <input
            type="text"
            placeholder="Search campaigns..."
            className="w-full rounded-full border border-border bg-gray-50 py-1.5 pl-10 pr-4 text-sm focus:border-primary/20 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
      </div>

      {/* Right section: Actions */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => showToast('Upgrade Plan clicked')}
          className="hidden md:block px-4 py-2 text-sm font-semibold text-text-secondary hover:text-text-primary transition-colors"
        >
          Upgrade Plan
        </button>
        <button 
          onClick={() => showToast('Create Campaign clicked')}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors flex items-center gap-1.5"
        >
          <Plus className="h-4 w-4 sm:hidden" />
          <span className="hidden sm:block">Create Campaign</span>
        </button>
        <div className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-gray-200 shadow-sm transition-transform hover:scale-105">
          <svg className="h-6 w-6 text-text-muted" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
          </svg>
        </div>
      </div>
    </nav>
  );
}
