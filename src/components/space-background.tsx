import { useMemo, memo } from 'react';
import { cn } from '@/lib/utils';

// Memoized star component for better performance
const Star = memo(function Star({ index, position }: { index: number; position: { left: string; top: string; delay: string; duration: string } }) {
  return (
    <div
      className={cn(
        'star absolute rounded-full bg-white shadow-glow',
        'animate-twinkle',
        index % 3 === 0 && 'w-0.5 h-0.5 opacity-70',
        index % 3 === 1 && 'w-1 h-1 opacity-85',
        index % 3 === 2 && 'w-1.5 h-1.5 opacity-95'
      )}
      style={{
        left: position.left,
        top: position.top,
        animationDelay: position.delay,
        animationDuration: position.duration,
        willChange: 'opacity',
      }}
    />
  );
});

export const SpaceBackground = memo(function SpaceBackground() {
  // Memoize star positions to prevent recalculation on re-renders
  // Reduced from 150 to 80 stars for better performance
  const starPositions = useMemo(() => {
    return Array.from({ length: 80 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${2 + Math.random() * 4}s`,
    }));
  }, []);

  return (
    <div 
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ contain: 'strict' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B1E] via-[#1B1B3A] to-[#0B0B1E]">
        {starPositions.map((position, i) => (
          <Star key={i} index={i} position={position} />
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/40 to-black" />
    </div>
  );
});
