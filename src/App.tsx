import { LayoutWrapper } from './components/layout/LayoutWrapper';
import { BillingForm } from './components/checkout/BillingForm';
import { OrderSummary } from './components/checkout/OrderSummary';

export default function App() {
  return (
    <LayoutWrapper>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mt-2">
        <div className="lg:col-span-2">
          <BillingForm />
        </div>
        <div className="lg:col-span-1 pt-0 lg:pt-11 mt-4 lg:mt-0">
          <OrderSummary />
        </div>
      </div>
    </LayoutWrapper>
  );
}
