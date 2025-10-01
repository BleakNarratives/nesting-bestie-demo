import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-transparent text-slate-500 text-center p-4 mt-8">
      <div className="container mx-auto text-xs">
        <p>
          This is a screening tool and does not guarantee eligibility. Please contact the respective agencies for official applications and decisions.
        </p>
        <p className="mt-1">
          &copy; {new Date().getFullYear()} Nesting Bestie.
        </p>
      </div>
    </footer>
  );
};

export default Footer;