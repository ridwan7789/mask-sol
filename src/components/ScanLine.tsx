import { useEffect, useState } from 'react';

export const ScanLine = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide after initial animation
    const timer = setTimeout(() => setIsVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 5 }}>
      <div 
        className="absolute left-0 right-0 h-[2px] opacity-30"
        style={{
          background: 'linear-gradient(90deg, transparent, hsl(187 100% 50%), transparent)',
          animation: 'line-scan 2s ease-in-out forwards',
          boxShadow: '0 0 20px hsl(187 100% 50% / 0.5)',
        }}
      />
    </div>
  );
};
