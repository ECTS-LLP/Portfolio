import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './blackHole.css';

interface BlackHoleProps {
  active: boolean;
  position: { x: number; y: number };
  onReset: () => void;
}

export function BlackHole({ active, onReset }: BlackHoleProps) {
  const [rotation, setRotation] = useState(0);
  const [collisionDelay, setCollisionDelay] = useState(false);

  useEffect(() => {
    if (!active) return;

    const timer = setTimeout(() => onReset(), 3000); // Reset after 3 seconds
    return () => clearTimeout(timer);
  }, [active, onReset]);

  // Continuous rotation animation
  useEffect(() => {
    if (!active) return;
    let animationFrame: number;
    const animate = () => {
      setRotation(prev => (prev + 0.2) % 360);
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [active]);

  // Handle collision with delay
  const handleCollision = () => {
    if (!collisionDelay) {
      setCollisionDelay(true);
      // Logic for collision
      setTimeout(() => {
        setCollisionDelay(false); // Reset delay after some time
      }, 2000); // 2 seconds delay
    }
  };

  // Create random star positions
  const stars = useMemo(() => {
    const starElements = [];
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      starElements.push(
        <div
          key={`star-${i}`}
          className="stars"
          style={{ '--x': `${x}%`, '--y': `${y}%` } as React.CSSProperties}
        />
      );
    }
    return starElements;
  }, []);

  // Create star trails
  const starTrails = useMemo(() => {
    const trails = [];
    for (let i = 0; i < 24; i++) {
      const angle = (i * 15) % 360;
      const distance = 100 + Math.random() * 50;
      trails.push(
        <div
          key={`trail-${i}`}
          className="star-trail"
          style={{
            '--angle': `${angle}deg`,
            '--distance': `${distance}px`,
          } as React.CSSProperties}
        />
      );
    }
    return trails;
  }, []);

  if (!active) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="black-hole-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="star-field">{stars}</div>
          {starTrails}
          
          <div className="black-hole-wrapper" onClick={handleCollision}>
            {/* Outer Glow */}
            <div className="outer-glow" />
            
            {/* Gravitational Trails */}
            <div className="gravitational-trails-container" style={{ transform: `rotate(${rotation}deg)` }}>
              {starTrails}
            </div>
            
            {/* Event Horizon */}
            <div className="event-horizon">
              <div className="event-horizon-inner" />
              <div className="event-horizon-glow" />
            </div>
            
            {/* Light Distortion Rings */}
            {[...Array(3)].map((_, i) => (
              <div
                key={`light-ring-${i}`}
                className="light-distortion-ring"
                style={{
                  '--ring': i,
                  '--total-rings': 3,
                } as React.CSSProperties}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
