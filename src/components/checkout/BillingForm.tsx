import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { Select } from '../common/Select';
import { Button } from '../common/Button';
import { useToast } from '../../context/ToastContext';

export function BillingForm() {
  const { showToast } = useToast();
  const [formData, setFormData] = React.useState({
    companyName: 'Acme Corp Dynamics',
    email: 'billing@acme.com',
    gst: '',
    pan: '',
    premise: '',
    street: '402, Business Park, Tech Avenue',
    state: '',
    city: 'san-francisco',
    country: 'United States',
    pincode: '94105',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const stateOptions = [
    { value: '', label: 'Select state' },
    { value: 'california', label: 'California' },
    { value: 'new-york', label: 'New York' },
  ];

  const cityOptions = [
    { value: '', label: 'Select city' },
    { value: 'san-francisco', label: 'San Francisco' },
    { value: 'new-york', label: 'New York' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Billing details saved successfully!');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Back link */}
      <div>
        <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to plans
        </a>
      </div>

      <div>
        <h1 className="text-[36px] font-bold leading-tight mb-1 text-text-primary">Review your details</h1>
        <p className="text-text-secondary">Manage your company information and tax compliance settings.</p>
      </div>

      <div className="bg-transparent lg:bg-white lg:p-8 lg:rounded-2xl lg:shadow-sm lg:border lg:border-border mt-6">
        <h2 className="text-[20px] font-semibold text-text-primary mb-6">Billing Information</h2>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
            <Input 
              label="Company Name" 
              name="companyName"
              placeholder="Company Name" 
              value={formData.companyName}
              onChange={handleInputChange}
            />
            <Input 
              label="Email Address" 
              name="email"
              type="email"
              placeholder="billing@acme.com" 
              value={formData.email}
              onChange={handleInputChange}
            />
            <Input 
              label="GST Number" 
              name="gst"
              placeholder="22AAAAA0000A1Z5" 
              value={formData.gst}
              onChange={handleInputChange}
            />
            <Input 
              label="PAN Number" 
              name="pan"
              placeholder="ABCDE1234F" 
              value={formData.pan}
              onChange={handleInputChange}
            />
            <div className="md:col-span-2">
              <Input 
                label="Street Address" 
                name="street"
                placeholder="Street Address" 
                value={formData.street}
                onChange={handleInputChange}
              />
            </div>
            <Select 
              label="City" 
              name="city"
              options={cityOptions}
              value={formData.city}
              onChange={handleInputChange}
            />
            <Input 
              label="Pin Code" 
              name="pincode"
              placeholder="Pincode" 
              value={formData.pincode}
              onChange={handleInputChange}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 lg:border-border mt-4">
            <Button 
              variant="secondary" 
              type="button" 
              onClick={() => showToast('Changes cancelled')}
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save Billing Details
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
