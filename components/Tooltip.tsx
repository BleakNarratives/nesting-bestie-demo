import React, { useState } from 'react';
import { QuestionMarkCircleIcon } from './icons/QuestionMarkCircleIcon';

interface TooltipProps {
  text: string;
}

export const Tooltip: React.FC<TooltipProps> = ({ text }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative flex items-center ml-2"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <QuestionMarkCircleIcon className="h-4 w-4 text-slate-400 cursor-pointer" />
      {isVisible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-brand-text-dark text-white text-xs rounded-md shadow-lg z-30 transition-opacity duration-300">
          {text}
          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-brand-text-dark"></div>
        </div>
      )}
    </div>
  );
};
