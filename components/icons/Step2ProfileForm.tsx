import React, { useState } from 'react';
// Fix: Correct import path for UserProfile type
import { UserProfile } from '../services/types';
import { FoodIcon } from './icons/FoodIcon';
import { UtilitiesIcon } from './icons/UtilitiesIcon';
import { HousingIcon } from './icons/HousingIcon';
import { HealthcareIcon } from './icons/HealthcareIcon';
import { Tooltip } from './Tooltip';

interface Step2ProfileFormProps {
  onSubmit: (profile: UserProfile) => void;
}

const needsOptions = [
  { name: "Food", icon: FoodIcon },
  { name: "Utilities", icon: UtilitiesIcon },
  { name: "Housing", icon: HousingIcon },
  { name: "Healthcare", icon: HealthcareIcon },
];
const utilityProviders = ["Evergy", "Atmos Energy", "Black Hills Energy", "Kansas Gas Service", "Local Co-op / Municipal", "Other/Unsure"];

const Step2ProfileForm: React.FC<Step2ProfileFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    householdSize: '1',
    monthlyIncome: '',
    zipCode: '',
    utilityProvider: '',
    needs: [] as string[],
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Omit<UserProfile, 'needs'>, string> & { needs?: string }>>({});


  const validateField = (name: keyof UserProfile, value: any): string | undefined => {
    switch (name) {
      case 'householdSize':
        return Number(value) < 1 ? 'Household size must be at least 1.' : undefined;
      case 'monthlyIncome':
        return Number(value) < 0 || value === '' ? 'Please enter a valid monthly income (e.g., 1500).' : undefined;
      case 'zipCode':
        return !/^\d{5}$/.test(value) ? 'Please enter a valid 5-digit zip code.' : undefined;
      case 'needs':
        return value.length === 0 ? 'Please select at least one area of need.' : undefined;
      default:
        return undefined;
    }
  };

  const validate = (): boolean => {
    const newErrors = {
      householdSize: validateField('householdSize', formData.householdSize),
      monthlyIncome: validateField('monthlyIncome', formData.monthlyIncome),
      zipCode: validateField('zipCode', formData.zipCode),
      needs: validateField('needs', formData.needs),
    };
    const validErrors = Object.fromEntries(Object.entries(newErrors).filter(([_, v]) => v != null));
    setErrors(validErrors);
    return Object.keys(validErrors).length === 0;
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const error = validateField(name as keyof UserProfile, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        householdSize: parseInt(formData.householdSize, 10),
        monthlyIncome: parseFloat(formData.monthlyIncome),
        zipCode: formData.zipCode,
        utilityProvider: formData.utilityProvider,
        needs: formData.needs,
      });
    }
  };

  const handleNeedsChange = (need: string) => {
    const newNeeds = formData.needs.includes(need)
        ? formData.needs.filter(n => n !== need)
        : [...formData.needs, need];
    setFormData(prev => ({ ...prev, needs: newNeeds }));
    const error = validateField('needs', newNeeds);
    setErrors(prev => ({ ...prev, needs: error }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let processedValue = value;
    if (name === "monthlyIncome") {
        // Allow only numbers and one decimal point
        processedValue = value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
    }
    setFormData(prev => ({ ...prev, [name]: processedValue }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fadeIn">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-brand-text-dark">Tell Us About Your Household</h2>
        <p className="text-brand-text mt-2 text-sm">You're taking a great step! Just a few details and we'll find what's available for you.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
        <div>
          <label htmlFor="householdSize" className="block text-sm font-medium text-brand-text">Household Size</label>
          <input type="number" name="householdSize" id="householdSize" value={formData.householdSize} onChange={handleInputChange} onBlur={handleBlur} min="1" className={`mt-1 block w-full px-3 py-2 bg-white border rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary ${errors.householdSize ? 'border-red-500' : 'border-slate-300'}`} />
          {errors.householdSize && <p className="text-red-500 text-xs mt-1">{errors.householdSize}</p>}
        </div>
        <div>
          <label htmlFor="monthlyIncome" className="flex items-center text-sm font-medium text-brand-text">
            Total Gross Monthly Income
            <Tooltip text="Gross income is your total pay before taxes or other deductions." />
          </label>
          <div className="relative mt-1">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-gray-500 sm:text-sm">$</span>
            </div>
            <input type="text" name="monthlyIncome" id="monthlyIncome" value={formData.monthlyIncome} onChange={handleInputChange} onBlur={handleBlur} className={`block w-full rounded-md pl-7 pr-3 py-2 focus:border-brand-primary focus:ring-brand-primary ${errors.monthlyIncome ? 'border-red-500' : 'border-slate-300'}`} placeholder="e.g. 1500.00" />
          </div>
          {errors.monthlyIncome && <p className="text-red-500 text-xs mt-1">{errors.monthlyIncome}</p>}
        </div>
        <div>
          <label htmlFor="zipCode" className="block text-sm font-medium text-brand-text">Zip Code</label>
          <input type="text" name="zipCode" id="zipCode" value={formData.zipCode} onChange={handleInputChange} onBlur={handleBlur} maxLength={5} className={`mt-1 block w-full px-3 py-2 bg-white border rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary ${errors.zipCode ? 'border-red-500' : 'border-slate-300'}`} placeholder="e.g., 66210"/>
          {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>}
        </div>
        <div>
          <label htmlFor="utilityProvider" className="flex items-center text-sm font-medium text-brand-text">
            Primary Utility Provider
            <Tooltip text="Select your main provider for electricity or natural gas. This helps find specific utility assistance programs." />
          </label>
           <select name="utilityProvider" id="utilityProvider" value={formData.utilityProvider} onChange={handleInputChange} onBlur={handleBlur} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary">
            <option value="" disabled>Select a provider</option>
            {utilityProviders.map(provider => <option key={provider} value={provider}>{provider}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-brand-text">What are your primary needs?</label>
        <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {needsOptions.map(need => (
             <div
              key={need.name}
              onClick={() => handleNeedsChange(need.name)}
              role="checkbox"
              aria-checked={formData.needs.includes(need.name)}
              tabIndex={0}
              onKeyDown={(e) => e.key === ' ' || e.key === 'Enter' ? handleNeedsChange(need.name) : null}
              className={`cursor-pointer rounded-xl border-2 p-4 text-center transition-all duration-200 flex flex-col items-center justify-center h-28 ${
                formData.needs.includes(need.name)
                  ? 'border-brand-primary bg-brand-primary/10 ring-2 ring-brand-primary'
                  : 'border-slate-300 bg-white hover:border-brand-primary/50'
              }`}
            >
              <need.icon className="h-8 w-8 mb-2 text-brand-primary-dark" />
              <span className="font-semibold text-brand-text-dark text-sm">{need.name}</span>
            </div>
          ))}
        </div>
        {errors.needs && <p className="text-red-500 text-xs mt-2">{errors.needs}</p>}
      </div>
      
      <div className="text-center pt-4">
        <button type="submit" className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-brand-primary-light">
          Check Eligibility
        </button>
      </div>
    </form>
  );
};

export default Step2ProfileForm;