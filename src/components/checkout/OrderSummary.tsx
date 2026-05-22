import React from 'react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { PricingCard } from './PricingCard';
import { WalletCard } from './WalletCard';
import { CouponSection } from './CouponSection';
import { useToast } from '../../context/ToastContext';

export function OrderSummary() {
  const { showToast } = useToast();

  return (
    <div className="flex flex-col gap-4">
      <Card className="p-5">
        <h2 className="text-[20px] font-semibold text-text-primary mb-6">Order Summary</h2>
        <PricingCard />
      </Card>

      <div className="flex flex-col gap-4">
        <WalletCard />
        <CouponSection />
        
        <Card className="p-5">
          <div className="space-y-3 mb-6 border-b border-border pb-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Subtotal</span>
              <span className="text-text-primary">₹14,999.00</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">GST Tax (18%)</span>
              <span className="text-text-primary">₹1,079.64</span>
            </div>
          </div>
          
          <div className="flex justify-between items-end mb-6 border-t border-dashed border-border pt-3">
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted">Total Due Today</span>
              <span className="text-2xl font-bold text-text-primary">₹16,078.64</span>
            </div>
            <div className="text-[10px] text-text-secondary pb-1">Billed in INR</div>
          </div>

          <Button 
            onClick={() => showToast('Processing payment...')}
            variant="primary" 
            fullWidth 
            size="lg" 
            className="font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all"
          >
            <span>Proceed to Payment</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </Button>
        </Card>
      </div>
      <p className="text-center text-[10px] text-text-muted px-4">By proceeding, you agree to our Terms of Service and Privacy Policy. All transactions are secure and encrypted.</p>
    </div>
  );
}
