import { useState, useEffect } from 'react';

const lines = [
  "We do not reveal faces.",
  "We reveal behavior."
];

export const PhilosophicalQuote = () => {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);

  useEffect(() => {
    const timers = lines.map((_, index) =>
      setTimeout(() => {
        setVisibleLines(prev => [...prev, index]);
      }, 2500 + index * 800)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="space-y-2 mt-8">
      {lines.map((line, index) => (
        <p
          key={index}
          className={`font-mono text-sm md:text-base tracking-wide transition-all duration-1000 ${
            visibleLines.includes(index)
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
          style={{
            color: index === 0 ? 'hsl(187 100% 50%)' : 'hsl(252 100% 68%)',
            textShadow: visibleLines.includes(index) 
              ? index === 0 
                ? '0 0 20px hsl(187 100% 50% / 0.5)' 
                : '0 0 20px hsl(252 100% 68% / 0.5)'
              : 'none',
          }}
        >
          {line}
        </p>
      ))}
    </div>
  );
};
