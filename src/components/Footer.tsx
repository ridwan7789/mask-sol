import { Twitter } from 'lucide-react';
import maskLogo from '@/assets/mask-logo.jpg';

const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
  </svg>
);

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border/30">
      {/* Glow line at top */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px]"
        style={{
          background: 'linear-gradient(90deg, transparent, hsl(187 100% 50% / 0.5), hsl(252 100% 68% / 0.5), transparent)',
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10 items-center">
          
          {/* Left: Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={maskLogo} 
                alt="Masked Truth" 
                className="w-10 h-10 rounded-full object-cover"
                style={{
                  boxShadow: '0 0 20px hsl(187 100% 50% / 0.3)',
                }}
              />
              <span className="font-display text-lg font-semibold tracking-wider text-foreground">
                Masked Truth
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-xs">
              Protecting privacy. Exposing patterns. Building trust in transparency.
            </p>
          </div>

          {/* Center: Social Links */}
          <div className="flex justify-center gap-4">
            <a
              href="https://x.com/MaskedTruthSol"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-12 h-12 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/10"
              style={{
                boxShadow: 'inset 0 0 15px hsl(187 100% 50% / 0.03)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 25px hsl(187 100% 50% / 0.3), inset 0 0 20px hsl(187 100% 50% / 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'inset 0 0 15px hsl(187 100% 50% / 0.03)';
              }}
              aria-label="Follow on X (Twitter)"
            >
              <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            </a>
            
            <a
              href="https://t.me/MaskedTruthSol"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-12 h-12 rounded-full border border-border/50 bg-card/30 backdrop-blur-sm transition-all duration-300 hover:border-secondary/50 hover:bg-secondary/10"
              style={{
                boxShadow: 'inset 0 0 15px hsl(252 100% 68% / 0.03)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 0 25px hsl(252 100% 68% / 0.3), inset 0 0 20px hsl(252 100% 68% / 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'inset 0 0 15px hsl(252 100% 68% / 0.03)';
              }}
              aria-label="Join Telegram"
            >
              <span className="text-muted-foreground group-hover:text-secondary transition-colors duration-300">
                <TelegramIcon />
              </span>
            </a>
          </div>

          {/* Right: Copyright */}
          <div className="flex flex-col items-center md:items-end gap-2">
            <p className="font-mono text-xs text-muted-foreground/60 tracking-wider uppercase">
              © {currentYear} Masked Truth
            </p>
            <p className="text-xs text-muted-foreground/40">
              All rights reserved
            </p>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="mt-12 pt-8 border-t border-border/20 text-center">
          <p 
            className="font-mono text-xs tracking-[0.3em] uppercase"
            style={{
              background: 'linear-gradient(90deg, hsl(187 100% 50% / 0.6), hsl(252 100% 68% / 0.6))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Privacy is a Right • Transparency is a Duty
          </p>
        </div>
      </div>
    </footer>
  );
};
