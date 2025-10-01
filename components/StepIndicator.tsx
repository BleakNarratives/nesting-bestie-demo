import React from 'react';
import { CheckIcon } from './icons/CheckIcon';

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const steps = ["Introduction", "Your Profile", "Eligibility Results"];

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep, totalSteps }) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center justify-center">
        {steps.slice(1).map((name, index) => {
          const stepIndex = index + 1;
          const isCompleted = currentStep > stepIndex;
          const isCurrent = currentStep === stepIndex;

          return (
            <li key={name} className={`relative ${index < totalSteps - 1 ? 'w-1/3' : ''}`}>
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className={`h-1 w-full transition-colors duration-500 ${isCompleted ? 'bg-brand-primary' : 'bg-brand-subtle'}`} />
              </div>
              <div className="relative flex flex-col items-center">
                 <span className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-500 ${
                    isCompleted 
                      ? 'bg-brand-primary' 
                      : isCurrent 
                      ? 'bg-brand-surface border-2 border-brand-primary' 
                      : 'bg-brand-surface border-2 border-brand-subtle'
                  }`}>
                  {isCompleted ? (
                    <CheckIcon className="h-5 w-5 text-white" aria-hidden="true" />
                  ) : isCurrent ? (
                     <span className="h-2.5 w-2.5 bg-brand-primary rounded-full" aria-hidden="true" />
                  ) : null}
                </span>
                 <span className={`mt-2 text-center text-xs transition-colors duration-500 ${isCurrent ? 'text-brand-primary-dark font-semibold' : 'text-brand-text'}`}>{name}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default StepIndicator;