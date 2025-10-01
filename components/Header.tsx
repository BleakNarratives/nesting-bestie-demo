import React from 'react';
import { SunflowerIcon } from './icons/SunflowerIcon';

const Header: React.FC = () => {
  return (
    <header className="relative z-10 bg-transparent text-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <SunflowerIcon className="h-10 w-10 text-yellow-300 mr-3" />
        <h1 className="text-2xl font-bold tracking-tight text-shadow">
          Nesting Bestie
        </h1>
      </div>
    </header>
  );
};

export default Header;