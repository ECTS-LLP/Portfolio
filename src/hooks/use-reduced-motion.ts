import { useState, useEffect } from 'react';

/**
 * Hook to detect user's reduced motion preference.
 * Respects the prefers-reduced-motion media query for accessibility.
 * 
 * @returns boolean - true if user prefers reduced motion
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') return false;
    
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    return mediaQuery.matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    // Modern browsers
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * Returns animation variants that respect reduced motion preferences.
 * When reduced motion is preferred, returns minimal/no animation variants.
 * 
 * @param prefersReducedMotion - boolean from useReducedMotion hook
 * @param fullVariants - the full animation variants to use when motion is allowed
 * @param reducedVariants - optional reduced variants (defaults to instant transitions)
 */
export function getAccessibleVariants<T extends object>(
  prefersReducedMotion: boolean,
  fullVariants: T,
  reducedVariants?: Partial<T>
): T {
  if (!prefersReducedMotion) return fullVariants;
  
  // Default reduced variants remove all motion
  const defaultReduced = Object.keys(fullVariants).reduce((acc, key) => {
    const value = fullVariants[key as keyof T];
    if (typeof value === 'object' && value !== null) {
      // Remove transition properties for instant changes
      const { transition, ...rest } = value as { transition?: unknown; [key: string]: unknown };
      acc[key as keyof T] = { ...rest, transition: { duration: 0 } } as T[keyof T];
    } else {
      acc[key as keyof T] = value;
    }
    return acc;
  }, {} as T);
  
  return { ...defaultReduced, ...reducedVariants } as T;
}
