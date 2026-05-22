import React from 'react';
import { Search, Info } from 'lucide-react';

export function SearchBar({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <Search className="h-4 w-4 text-text-muted" />
      </div>
      <input
        type="text"
        className="block w-full rounded-md border border-border bg-white py-2 pl-9 pr-3 text-sm placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        placeholder="Find influencers to collaborate with"
      />
    </div>
  );
}
