import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Tag } from 'lucide-react';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { useToast } from '../../context/ToastContext';

export function CouponSection() {
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(true);
  const [couponCode, setCouponCode] = useState('');
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>('WELCOME20');

  const coupons = [
    { id: 'WELCOME20', title: 'WELCOME20', desc: '20% off on your first month' },
    { id: 'ANNUAL50', title: 'ANNUAL50', desc: '50% off on annual plans' },
  ];

  return (
    <Card className="overflow-hidden">
      {/* Accordion Header */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between bg-white px-5 py-4 hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-2 text-sm font-semibold text-text-primary">
          <Tag className="h-4 w-4 text-text-secondary" />
          Apply Coupon
        </div>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-text-muted" />
        ) : (
          <ChevronDown className="h-4 w-4 text-text-muted" />
        )}
      </button>

      {/* Accordion Body */}
      {isOpen && (
        <div className="border-t border-border p-5 pb-5 bg-white space-y-4">
          <div className="flex gap-2">
            <Input 
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder="Coupon Code" 
              className="h-10 border-border bg-gray-50"
            />
            <button 
              onClick={() => showToast(couponCode ? `Coupon ${couponCode} applied!` : 'Please enter a coupon code')}
              className="bg-text-primary text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
            >
              Apply
            </button>
          </div>

          <div className="space-y-3 pt-2">
            {coupons.map((coupon) => (
              <label 
                key={coupon.id} 
                className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 hover:border-gray-300 transition-colors ${
                  selectedCoupon === coupon.id ? 'border-primary bg-primary/5' : 'border-border'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-text-primary">{coupon.title}</span>
                  <span className="text-xs text-text-secondary">{coupon.desc}</span>
                </div>
                <div className="flex h-4 w-4 items-center justify-center rounded-full border border-gray-300 bg-white">
                  {selectedCoupon === coupon.id && (
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  )}
                </div>
                {/* Hidden real radio input for accessibility if form structured, skipping for UI sim */}
                <input 
                  type="radio" 
                  name="coupon" 
                  value={coupon.id}
                  checked={selectedCoupon === coupon.id}
                  onChange={() => {
                    setSelectedCoupon(coupon.id);
                    showToast(`${coupon.title} selected`);
                  }}
                  className="hidden"
                />
              </label>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}
