import React from 'react';
import { ThumbsUpIcon } from './icons/ThumbsUpIcon';
import { LockIcon } from './icons/LockIcon';
import { FlagIcon } from './icons/FlagIcon';

interface Step1IntroductionProps {
  onStart: () => void;
  name?: string | null;
}

const Step1Introduction: React.FC<Step1IntroductionProps> = ({ onStart, name }) => {
  return (
    <div className="text-center animate-fadeIn">
      <h2 className="text-3xl font-extrabold text-brand-text-dark tracking-tight sm:text-4xl">
        {name ? `Welcome, ${name}.` : "Find Support in Kansas, Simplified."}
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-text">
        {name ? "This tool was built to help. Let's get started." : "Answering a few simple questions can help you discover food, housing, and utility assistance programs you may be eligible for."}
      </p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <ThumbsUpIcon className="h-8 w-8 text-brand-primary" />
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-brand-text-dark">Quick & Easy</h3>
            <p className="mt-1 text-sm text-brand-text">Our streamlined process takes just a few minutes to complete.</p>
          </div>
        </div>
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <LockIcon className="h-8 w-8 text-brand-primary" />
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-brand-text-dark">Private & Secure</h3>
            <p className="mt-1 text-sm text-brand-text">Your information is confidential and used only to find matching resources.</p>
          </div>
        </div>
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <FlagIcon className="h-8 w-8 text-brand-primary" />
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-brand-text-dark">Kansas Focused</h3>
            <p className="mt-1 text-sm text-brand-text">Results are tailored to state, county, and local programs in Kansas.</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <button
          onClick={onStart}
          className="bg-brand-primary hover:bg-brand-primary-dark text-white font-bold py-4 px-10 rounded-full text-xl transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-brand-primary-light"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Step1Introduction;