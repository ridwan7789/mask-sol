import { useEffect, useRef, useState } from 'react';
import { Check, Zap, Shield, Eye, Rocket, Globe } from 'lucide-react';

interface Phase {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  status: 'completed' | 'current' | 'upcoming';
  icon: React.ReactNode;
  items: string[];
}

const phases: Phase[] = [
  {
    id: 1,
    title: 'Phase 1',
    subtitle: 'Foundation',
    description: 'Building the core infrastructure and community',
    status: 'completed',
    icon: <Shield className="w-5 h-5" />,
    items: [
      'Core team assembly',
      'Whitepaper release',
      'Website launch',
      'Community building',
    ],
  },
  {
    id: 2,
    title: 'Phase 2',
    subtitle: 'Token Launch',
    description: 'Fair launch and initial market presence',
    status: 'completed',
    icon: <Rocket className="w-5 h-5" />,
    items: [
      'Token deployment on Solana',
      'DEX listing',
      'Initial liquidity provision',
      'Marketing campaign',
    ],
  },
  {
    id: 3,
    title: 'Phase 3',
    subtitle: 'Detection Engine',
    description: 'Behavioral analysis tools development',
    status: 'current',
    icon: <Eye className="w-5 h-5" />,
    items: [
      'On-chain pattern recognition',
      'Wallet behavior scoring',
      'Alert system development',
      'Dashboard beta release',
    ],
  },
  {
    id: 4,
    title: 'Phase 4',
    subtitle: 'Ecosystem Growth',
    description: 'Expanding partnerships and integrations',
    status: 'upcoming',
    icon: <Zap className="w-5 h-5" />,
    items: [
      'CEX listings',
      'Strategic partnerships',
      'API for third-party integration',
      'Mobile application',
    ],
  },
  {
    id: 5,
    title: 'Phase 5',
    subtitle: 'Global Expansion',
    description: 'Worldwide adoption and governance',
    status: 'upcoming',
    icon: <Globe className="w-5 h-5" />,
    items: [
      'DAO governance launch',
      'Multi-chain expansion',
      'Institutional partnerships',
      'Global privacy advocacy',
    ],
  },
];

export const Roadmap = () => {
  const [visiblePhases, setVisiblePhases] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const phaseId = parseInt(entry.target.getAttribute('data-phase') || '0');
            setVisiblePhases((prev) => {
              if (!prev.includes(phaseId)) {
                return [...prev, phaseId];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: '-50px' }
    );

    const phaseElements = document.querySelectorAll('[data-phase]');
    phaseElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const getStatusStyles = (status: Phase['status']) => {
    switch (status) {
      case 'completed':
        return {
          markerBg: 'bg-primary',
          markerGlow: '0 0 30px hsl(187 100% 50% / 0.6), 0 0 60px hsl(187 100% 50% / 0.3)',
          lineBg: 'bg-primary/50',
          textColor: 'text-primary',
        };
      case 'current':
        return {
          markerBg: 'bg-gradient-to-br from-primary to-secondary',
          markerGlow: '0 0 40px hsl(187 100% 50% / 0.5), 0 0 80px hsl(252 100% 68% / 0.4)',
          lineBg: 'bg-gradient-to-b from-primary/50 to-secondary/30',
          textColor: 'text-gradient',
        };
      case 'upcoming':
        return {
          markerBg: 'bg-muted',
          markerGlow: '0 0 20px hsl(218 15% 60% / 0.3)',
          lineBg: 'bg-muted/30',
          textColor: 'text-muted-foreground',
        };
    }
  };

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32">
      {/* Section Header */}
      <div className="container mx-auto px-6 lg:px-12 mb-16 lg:mb-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-wider mb-4">
            <span className="text-foreground">The </span>
            <span className="text-gradient">Roadmap</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our journey towards privacy-preserving transparency
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="container mx-auto px-6 lg:px-12">
        <div className="relative">
          {/* Central timeline line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2">
            <div 
              className="h-full"
              style={{
                background: 'linear-gradient(180deg, hsl(187 100% 50% / 0.5) 0%, hsl(252 100% 68% / 0.3) 60%, hsl(218 15% 60% / 0.2) 100%)',
              }}
            />
          </div>

          {/* Mobile timeline line */}
          <div className="lg:hidden absolute left-8 top-0 bottom-0 w-[2px]">
            <div 
              className="h-full"
              style={{
                background: 'linear-gradient(180deg, hsl(187 100% 50% / 0.5) 0%, hsl(252 100% 68% / 0.3) 60%, hsl(218 15% 60% / 0.2) 100%)',
              }}
            />
          </div>

          {/* Phases */}
          <div className="space-y-12 lg:space-y-0">
            {phases.map((phase, index) => {
              const styles = getStatusStyles(phase.status);
              const isVisible = visiblePhases.includes(phase.id);
              const isEven = index % 2 === 0;

              return (
                <div
                  key={phase.id}
                  data-phase={phase.id}
                  className={`relative lg:flex lg:items-center transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  {/* Desktop layout */}
                  <div className={`hidden lg:flex w-full items-center ${isEven ? '' : 'flex-row-reverse'}`}>
                    {/* Content side */}
                    <div className={`w-[calc(50%-40px)] ${isEven ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div 
                        className={`inline-block p-6 lg:p-8 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm transition-all duration-500 hover:border-primary/30 ${
                          isEven ? 'ml-auto' : 'mr-auto'
                        }`}
                        style={{
                          boxShadow: phase.status === 'current' 
                            ? '0 0 40px hsl(187 100% 50% / 0.1), inset 0 0 30px hsl(187 100% 50% / 0.03)'
                            : 'none',
                        }}
                      >
                        {/* Phase header */}
                        <div className={`flex items-center gap-3 mb-4 ${isEven ? 'justify-end' : 'justify-start'}`}>
                          <span className={`font-mono text-xs uppercase tracking-widest ${styles.textColor}`}>
                            {phase.title}
                          </span>
                          {phase.status === 'completed' && (
                            <span className="flex items-center gap-1 text-xs text-primary">
                              <Check className="w-3 h-3" /> Complete
                            </span>
                          )}
                          {phase.status === 'current' && (
                            <span className="flex items-center gap-1 text-xs text-secondary animate-pulse">
                              <span className="w-2 h-2 rounded-full bg-secondary" /> In Progress
                            </span>
                          )}
                        </div>

                        <h3 className={`font-display text-xl lg:text-2xl font-semibold tracking-wide mb-2 ${
                          phase.status === 'current' ? 'text-gradient' : 'text-foreground'
                        }`}>
                          {phase.subtitle}
                        </h3>
                        
                        <p className="text-muted-foreground text-sm mb-4">
                          {phase.description}
                        </p>

                        {/* Items list */}
                        <ul className={`space-y-2 ${isEven ? 'text-right' : 'text-left'}`}>
                          {phase.items.map((item, i) => (
                            <li 
                              key={i}
                              className={`flex items-center gap-2 text-sm text-muted-foreground/80 ${
                                isEven ? 'justify-end flex-row-reverse' : ''
                              }`}
                            >
                              <span 
                                className="w-1 h-1 rounded-full"
                                style={{
                                  backgroundColor: phase.status === 'completed' 
                                    ? 'hsl(187 100% 50%)' 
                                    : phase.status === 'current'
                                    ? 'hsl(252 100% 68%)'
                                    : 'hsl(218 15% 60%)',
                                }}
                              />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Center marker */}
                    <div className="relative z-10 flex items-center justify-center w-20">
                      <div
                        className={`w-12 h-12 rounded-full ${styles.markerBg} flex items-center justify-center transition-all duration-500`}
                        style={{ boxShadow: styles.markerGlow }}
                      >
                        <span className={phase.status === 'upcoming' ? 'text-muted-foreground' : 'text-primary-foreground'}>
                          {phase.icon}
                        </span>
                      </div>
                    </div>

                    {/* Empty side */}
                    <div className="w-[calc(50%-40px)]" />
                  </div>

                  {/* Mobile layout */}
                  <div className="lg:hidden flex items-start gap-6 pl-4">
                    {/* Marker */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`w-10 h-10 rounded-full ${styles.markerBg} flex items-center justify-center`}
                        style={{ boxShadow: styles.markerGlow }}
                      >
                        <span className={phase.status === 'upcoming' ? 'text-muted-foreground' : 'text-primary-foreground'}>
                          {phase.icon}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div 
                      className="flex-1 p-5 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm"
                      style={{
                        boxShadow: phase.status === 'current' 
                          ? '0 0 30px hsl(187 100% 50% / 0.1)'
                          : 'none',
                      }}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`font-mono text-xs uppercase tracking-widest ${styles.textColor}`}>
                          {phase.title}
                        </span>
                        {phase.status === 'completed' && (
                          <Check className="w-3 h-3 text-primary" />
                        )}
                        {phase.status === 'current' && (
                          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                        )}
                      </div>

                      <h3 className={`font-display text-lg font-semibold tracking-wide mb-2 ${
                        phase.status === 'current' ? 'text-gradient' : 'text-foreground'
                      }`}>
                        {phase.subtitle}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm mb-3">
                        {phase.description}
                      </p>

                      <ul className="space-y-1.5">
                        {phase.items.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground/80">
                            <span 
                              className="w-1 h-1 rounded-full"
                              style={{
                                backgroundColor: phase.status === 'completed' 
                                  ? 'hsl(187 100% 50%)' 
                                  : phase.status === 'current'
                                  ? 'hsl(252 100% 68%)'
                                  : 'hsl(218 15% 60%)',
                              }}
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
