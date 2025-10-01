import React from 'react';

interface ThemedBackgroundProps {
  step: number;
}

// A simple star SVG component
const Star = ({ style }: { style: React.CSSProperties }) => (
  <svg viewBox="0 0 10 10" style={style} className="absolute text-yellow-200/80" fill="currentColor">
    <path d="M5 0 L6.12 3.45 L9.87 3.45 L7.37 5.59 L8.5 9.05 L5 6.91 L1.5 9.05 L2.63 5.59 L0.12 3.45 L3.87 3.45 Z" />
  </svg>
);

export const ThemedBackground: React.FC<ThemedBackgroundProps> = ({ step }) => {
  const stars = React.useMemo(() => 
    Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      style: {
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        width: `${Math.random() * 2 + 1}px`,
        animation: `float ${Math.random() * 10 + 5}s ease-in-out infinite ${Math.random() * 2}s`,
      },
    })), []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden transition-colors duration-1000" style={{
      background: `linear-gradient(to bottom, ${
        step < 4 ? '#1e293b' : '#3b82f6' 
      }, ${
        step < 4 ? '#475569' : '#a5b4fc'
      })`
    }}>
        {/* Night sky elements */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${step < 4 ? 'opacity-100' : 'opacity-0'}`}>
            {stars.map(star => <Star key={star.id} style={star.style} />)}
            <div 
              className="absolute top-1/4 left-1/4 h-12 w-12 bg-white/90 rounded-full"
              style={{ boxShadow: '0 0 20px 5px white' }}
            ></div>
        </div>
        
        {/* Sunrise elements for final step */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${step === 4 ? 'opacity-100' : 'opacity-0'}`}>
            <div 
              className="absolute -bottom-1/4 left-1/2 -translate-x-1/2 h-1/2 w-[150%] bg-yellow-300/50 rounded-full"
              style={{ filter: 'blur(50px)' }}
            ></div>
            <div 
              className="absolute top-1/2 left-1/4 h-8 w-24 bg-white/30 rounded-full animate-float"
              style={{ filter: 'blur(10px)', animationDelay: '1s' }}
            ></div>
            <div 
              className="absolute top-1/3 right-1/4 h-12 w-32 bg-white/20 rounded-full animate-float"
              style={{ filter: 'blur(15px)' }}
            ></div>
        </div>
    </div>
  );
};
