import React, { useEffect, useRef, useState, ReactNode } from 'react';

interface AnimatedHeroProps {
  title?: string;
  _subtitle?: string;
  description?: string;
  primaryButton?: {
    text: string;
    onClick: () => void;
  };
  secondaryButton?: {
    text: string;
    onClick: () => void;
  };
  _interactiveHint?: string;
  className?: string;
  particleCount?: number;
  reducedMotion?: boolean;
  children?: ReactNode;
}

export const AnimatedHero: React.FC<AnimatedHeroProps> = ({
  title = "SKILLSET AI",
  _subtitle,
  description = "Discover tools and insights for your tech career journey.",
  primaryButton,
  secondaryButton,
  _interactiveHint = "Scroll to Explore",
  className = "",
  particleCount = 20,
  reducedMotion = false,
  children
}) => {
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [isStaticAnimation, setIsStaticAnimation] = useState(false);
  const startTimeRef = useRef(Date.now());
// Reduced particle count for performance
  const adjustedParticleCount = reducedMotion ? 3 : Math.max(3, particleCount);

  // Auto animation loop
  useEffect(() => {
    const animate = () => {
      const currentTime = (Date.now() - startTimeRef.current) * 0.001;

      if (isAutoMode) {
        const x = Math.sin(currentTime * 0.3) * 10 + Math.sin(currentTime * 0.17) * 8;
        const y = Math.cos(currentTime * 0.2) * 8 + Math.cos(currentTime * 0.23) * 6;
        setCursor({ x, y });
      } else if (!isStaticAnimation) {
        const subtleX = Math.sin(currentTime * 1.5) * 2;
        const subtleY = Math.cos(currentTime * 1.2) * 1.6;

        setCursor(prev => ({
          ...prev,
          x: prev.x + subtleX,
          y: prev.y + subtleY
        }));
      }

      // Loop automatically
      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isAutoMode, isStaticAnimation]);

  // Reduced motion support - disable particle animations
  useEffect(() => {
    if (reducedMotion) {
      setIsAutoMode(true);
      setIsStaticAnimation(true);
    }
  }, [reducedMotion]);

  return (
    <section
      className={`relative w-full min-h-screen bg-[var(--color-bg-main)] overflow-hidden ${className}`}
      onMouseMove={(e: React.MouseEvent) => {
        if (!reducedMotion) {
          const x = (e.clientX / window.innerWidth - 0.5) * 10;
          const y = (e.clientY / window.innerHeight - 0.5) * 10;
          // Subtle background shift on mouse move
          ;(e.target as HTMLElement).style.backgroundPosition = `${x}px ${y}px`;
        }
      }}
      // Respect reduced motion preference
      style={{
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          animation: 'none'
        }
      }}
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[var(--color-bg-main)] via-indigo-600/20 to-cyan-500/10" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-lg" />
      </div>

      {/* Minimal particle canvas */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none"
      >
{adjustedParticleCount > 0 && (
              <div className="relative w-full h-full">
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    width: `${adjustedParticleCount * 2 + 4}rem`,
                    height: `${adjustedParticleCount * 2 + 4}rem`
                  }}
                >
                  {/* Particle grid - reduced for performance */}
                  {[...Array(adjustedParticleCount)].map((_, i) => (
                    <div
                      key={i}
                      className="particle absolute rounded-full will-change-transform opacity-50"
                      style={{
                        left: `${(i % 4) * 2 + 1}rem`,
                        top: `${Math.floor(i / 4) * 2 + 1}rem`,
                        width: "0.3rem",
                        height: "0.3rem",
                        background: "var(--color-primary, #818CF8)",
                        boxShadow: "0 0 0.5rem 0 var(--color-primary, #818CF8)"
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
      </div>

      {/* Hero Content - using CSS vars from design system */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 pt-12">
        {children ? (
          children
        ) : (
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              <span className="bg-gradient-to-b from-indigo-400 via-cyan-300 to-indigo-200 bg-clip-text text-transparent">
                {title}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-indigo-300 mb-8 max-w-xl mx-auto leading-relaxed">
              {description}
            </p>

            {/* Call to Action - SkillSetAI styling */}
            <div className="space-y-3">
              {primaryButton && (
                <button
                  onClick={primaryButton.onClick}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-400 text-white font-medium rounded-full transition-colors duration-300 inline-flex items-center gap-2"
                >
                  {primaryButton.text}
                </button>
              )}
              {secondaryButton && (
                <button
                  onClick={secondaryButton.onClick}
                  className="px-6 py-3 border-2 border-indigo-400 hover:bg-indigo-500/20 text-indigo-300 font-medium rounded-full transition-colors duration-300 inline-flex items-center gap-2"
                >
                  {secondaryButton.text}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Ambient glow effects */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          '@keyframes slow-shift': {
            '0%': { backgroundPosition: '0 0' },
            '100%': { backgroundPosition: '100% 100%' }
          }
        }}
      >
        <div
          className="absolute top-20 left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-xl animate-slow-shift"
        />
        <div
          className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-xl animate-slow-start-delay"
          style={{ animationDelay: '2s' }}
        />
      </div>
    </section>
  );
};