import { ParticleBackground } from '@/components/ParticleBackground';
import { FloatingMask } from '@/components/FloatingMask';
import { PhilosophicalQuote } from '@/components/PhilosophicalQuote';
import { CTAButton } from '@/components/CTAButton';
import { ScanLine } from '@/components/ScanLine';
import { GridOverlay } from '@/components/GridOverlay';
import { Roadmap } from '@/components/Roadmap';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="relative bg-background" style={{ minHeight: '100vh' }}>
      {/* Background layers */}
      <ParticleBackground />
      <GridOverlay />
      <ScanLine />
      
      {/* Gradient overlays for depth */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, hsl(252 100% 68% / 0.08) 0%, transparent 50%)',
          zIndex: 1,
        }}
      />
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 20%, hsl(187 100% 50% / 0.05) 0%, transparent 40%)',
          zIndex: 1,
        }}
      />
      
      {/* Vignette */}
      <div 
        className="fixed inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, hsl(228 50% 3.5% / 0.6) 100%)',
          zIndex: 2,
        }}
      />

      {/* Main content */}
      <main className="relative z-10 min-h-screen flex items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left: Floating Mask */}
            <div className="flex justify-center lg:justify-start order-1 lg:order-1">
              <div className="opacity-0-initial animate-fade-in-up">
                <FloatingMask />
              </div>
            </div>

            {/* Right: Hero Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-2">
              
              {/* Main Headline */}
              <h1 className="opacity-0-initial animate-fade-in-up delay-200">
                <span className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-wider text-foreground mb-2">
                  Welcome to
                </span>
                <span 
                  className="block text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold tracking-wider text-gradient"
                  style={{
                    textShadow: '0 0 60px hsl(187 100% 50% / 0.3)',
                  }}
                >
                  Masked Truth
                </span>
              </h1>

              {/* Subheadline */}
              <p 
                className="opacity-0-initial animate-fade-in-up delay-400 mt-6 text-lg md:text-xl lg:text-2xl font-body font-light tracking-wide text-muted-foreground"
              >
                Privacy is a Right. Transparency is a Duty.
              </p>

              {/* Divider */}
              <div 
                className="opacity-0-initial animate-fade-in-up delay-500 w-24 h-[1px] my-8"
                style={{
                  background: 'linear-gradient(90deg, hsl(187 100% 50% / 0.5), hsl(252 100% 68% / 0.5))',
                }}
              />

              {/* Description */}
              <p className="opacity-0-initial animate-fade-in-up delay-500 max-w-lg text-base md:text-lg font-body text-muted-foreground/80 leading-relaxed">
                Masked Truth is a crypto project focused on privacy and transparency — protecting user anonymity while exposing on-chain criminal patterns through behavioral analysis, not identity exposure.
              </p>

              {/* Philosophical Quote */}
              <div className="opacity-0-initial animate-fade-in delay-700">
                <PhilosophicalQuote />
              </div>

              {/* CTA Buttons */}
              <div className="opacity-0-initial animate-fade-in-up delay-1000 flex flex-col sm:flex-row gap-4 mt-12">
                <CTAButton 
                  href="https://x.com/MaskedTruthSol" 
                  icon="twitter"
                  variant="primary"
                >
                  Follow on X
                </CTAButton>
                <CTAButton 
                  href="https://t.me/MaskedTruthSol" 
                  icon="telegram"
                  variant="secondary"
                >
                  Join Telegram
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Roadmap Section */}
      <div className="relative z-10">
        <Roadmap />
      </div>

      {/* Footer */}
      <Footer />

      {/* Bottom gradient fade */}
      <div 
        className="fixed bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, hsl(228 50% 3.5%), transparent)',
          zIndex: 3,
        }}
      />

      {/* Subtle noise texture overlay */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.015]"
        style={{
          zIndex: 4,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};

export default Index;
