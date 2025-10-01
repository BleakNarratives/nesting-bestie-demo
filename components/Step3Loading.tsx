import React from 'react';
import { SparkleIcon } from './icons/SparkleIcon';

const Step3Loading: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12">
      <div className="relative h-24 w-24">
         <SparkleIcon className="animate-ping absolute inline-flex h-full w-full rounded-full text-brand-primary opacity-75" />
         <SparkleIcon className="relative inline-flex rounded-full h-24 w-24 text-brand-primary" />
      </div>
      <h2 className="text-2xl font-bold text-brand-text-dark mt-8">Finding Your Resources...</h2>
      <p className="text-brand-text mt-2">We're checking your information against available programs. This should only take a moment.</p>
    </div>
  );
};

export default Step3Loading;