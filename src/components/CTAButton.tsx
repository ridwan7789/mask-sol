import { Twitter } from 'lucide-react';

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  icon?: 'twitter' | 'telegram';
  variant?: 'primary' | 'secondary';
}

export const CTAButton = ({ href, children, icon, variant = 'primary' }: CTAButtonProps) => {
  const TelegramIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group relative inline-flex items-center gap-3 px-8 py-4 
        rounded-[14px] font-display text-sm uppercase tracking-[0.2em]
        transition-all duration-500 ease-out
        ${variant === 'primary' 
          ? 'bg-transparent border border-primary/50 text-primary hover:border-primary hover:bg-primary/10' 
          : 'bg-transparent border border-secondary/50 text-secondary hover:border-secondary hover:bg-secondary/10'
        }
      `}
      style={{
        boxShadow: variant === 'primary' 
          ? 'inset 0 0 20px hsl(187 100% 50% / 0.05)' 
          : 'inset 0 0 20px hsl(252 100% 68% / 0.05)',
      }}
      onMouseEnter={(e) => {
        const target = e.currentTarget;
        target.style.boxShadow = variant === 'primary'
          ? '0 0 30px hsl(187 100% 50% / 0.3), 0 0 60px hsl(187 100% 50% / 0.15), inset 0 0 30px hsl(187 100% 50% / 0.1)'
          : '0 0 30px hsl(252 100% 68% / 0.3), 0 0 60px hsl(252 100% 68% / 0.15), inset 0 0 30px hsl(252 100% 68% / 0.1)';
        target.style.transform = 'scale(1.02)';
      }}
      onMouseLeave={(e) => {
        const target = e.currentTarget;
        target.style.boxShadow = variant === 'primary' 
          ? 'inset 0 0 20px hsl(187 100% 50% / 0.05)' 
          : 'inset 0 0 20px hsl(252 100% 68% / 0.05)';
        target.style.transform = 'scale(1)';
      }}
    >
      {/* Shimmer effect */}
      <span className="absolute inset-0 overflow-hidden rounded-[14px]">
        <span 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: variant === 'primary'
              ? 'linear-gradient(90deg, transparent, hsl(187 100% 50% / 0.1), transparent)'
              : 'linear-gradient(90deg, transparent, hsl(252 100% 68% / 0.1), transparent)',
            animation: 'shimmer 1.5s infinite',
          }}
        />
      </span>
      
      {icon === 'twitter' && <Twitter className="w-5 h-5" />}
      {icon === 'telegram' && <TelegramIcon />}
      
      <span className="relative">{children}</span>
    </a>
  );
};
