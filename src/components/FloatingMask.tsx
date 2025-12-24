import { useEffect, useRef, useState } from 'react';
import maskLogo from '@/assets/mask-logo.jpg';

export const FloatingMask = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const rotateY = ((e.clientX - centerX) / window.innerWidth) * 15;
      const rotateX = ((centerY - e.clientY) / window.innerHeight) * 10;
      
      setRotation({ x: rotateX, y: rotateY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative flex items-center justify-center"
      style={{ perspective: '1000px' }}
    >
      {/* Outer glow rings */}
      <div className="absolute w-[120%] h-[120%] rounded-full opacity-20 animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, hsl(187 100% 50% / 0.3) 0%, transparent 70%)',
        }}
      />
      <div className="absolute w-[140%] h-[140%] rounded-full opacity-10 animate-pulse-glow delay-500"
        style={{
          background: 'radial-gradient(circle, hsl(252 100% 68% / 0.2) 0%, transparent 70%)',
        }}
      />
      
      {/* Rotating ring */}
      <div 
        className="absolute w-[110%] h-[110%] rounded-full border border-primary/20 animate-rotate-slow"
        style={{
          boxShadow: '0 0 30px hsl(187 100% 50% / 0.1)',
        }}
      />
      
      {/* Main mask container */}
      <div
        className={`relative transition-all duration-300 ease-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Reflection/glow behind */}
        <div 
          className="absolute inset-0 blur-2xl opacity-50 scale-110"
          style={{
            background: 'linear-gradient(135deg, hsl(187 100% 50% / 0.4), hsl(252 100% 68% / 0.4))',
            borderRadius: '50%',
          }}
        />
        
        {/* The mask image */}
        <img
          src={maskLogo}
          alt="Masked Truth Logo"
          className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain animate-breathe rounded-full"
          style={{
            filter: 'drop-shadow(0 0 40px hsl(187 100% 50% / 0.4)) drop-shadow(0 0 80px hsl(252 100% 68% / 0.3))',
          }}
          onLoad={() => setIsLoaded(true)}
        />
      </div>
      
      {/* Floating particles around mask */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary animate-pulse-glow"
          style={{
            left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 6)}%`,
            top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 6)}%`,
            animationDelay: `${i * 200}ms`,
            boxShadow: '0 0 10px hsl(187 100% 50% / 0.8)',
          }}
        />
      ))}
    </div>
  );
};
