import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  opacity: number;
  size: number;
  color: string;
  creationTime: number;
}

const NUM_PARTICLES_RENDERED = 7; // Max particles visible at once
const PARTICLE_LIFESPAN = 500; // ms
const ORB_SIZE = 20; // px
const PARTICLE_BASE_SIZE = 8; // px

// Theme colors (hardcoded for JS, matching CSS variables)
const COLOR_ACCENT = '#9D4EDD';
const COLOR_SECONDARY = '#2A2A4E';
const COLOR_TEXT = '#F0F0F0';
const TRAIL_COLORS = [COLOR_ACCENT, COLOR_SECONDARY, COLOR_TEXT, COLOR_ACCENT]; // Weighted towards accent

const CursorTrail: React.FC = () => {
  const [orbPosition, setOrbPosition] = useState({ x: -100, y: -100 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isPointerActive, setIsPointerActive] = useState(false);
  const lastParticleTimeRef = useRef<number>(0);
  const requestRef = useRef<number>();

  const handleMouseMove = useCallback((event: MouseEvent) => {
    if (!isPointerActive) setIsPointerActive(true);
    
    const currentTime = Date.now();
    setOrbPosition({ x: event.clientX, y: event.clientY });

    // Add new particle on a timer/distance (simplified here with a time interval)
    if (currentTime - lastParticleTimeRef.current > 30) { // Add particle roughly every 30ms
      const newParticle: Particle = {
        id: currentTime + Math.random(), // More unique ID
        x: event.clientX + (Math.random() - 0.5) * 10, // Slight random offset
        y: event.clientY + (Math.random() - 0.5) * 10, // Slight random offset
        opacity: 1,
        size: Math.random() * PARTICLE_BASE_SIZE + (PARTICLE_BASE_SIZE / 2), // Random size around base
        color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
        creationTime: currentTime,
      };
      
      setParticles(prevParticles => {
        const updated = [newParticle, ...prevParticles];
        // Keep array somewhat manageable, actual rendering limit is separate
        return updated.length > NUM_PARTICLES_RENDERED * 3 ? updated.slice(0, NUM_PARTICLES_RENDERED * 3) : updated;
      });
      lastParticleTimeRef.current = currentTime;
    }
  }, [isPointerActive]);

  const handleMouseLeave = useCallback(() => {
    setIsPointerActive(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsPointerActive(true);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseenter', handleMouseEnter); // Attach to body for better detection
    document.body.addEventListener('mouseleave', handleMouseLeave); // Attach to body

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave]);

  useEffect(() => {
    const animateParticles = () => {
      const now = Date.now();
      setParticles(prevParticles =>
        prevParticles.filter(p => {
          const age = now - p.creationTime;
          if (age >= PARTICLE_LIFESPAN) {
            return false; // Remove particle
          }
          // Opacity can be directly calculated in style or updated here
          // p.opacity = 1 - (age / PARTICLE_LIFESPAN); // This would modify state constantly
          return true;
        })
      );
      requestRef.current = requestAnimationFrame(animateParticles);
    };

    requestRef.current = requestAnimationFrame(animateParticles);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []); // Empty dependency array, animation loop runs independently

  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  // Determine opacity based on age for rendering
  const nowForRender = Date.now();

  return (
    <>
      {isPointerActive && (
        <div
          className="cursor-orb"
          style={{
            transform: `translate(${orbPosition.x}px, ${orbPosition.y}px)`,
            // width/height/backgroundColor will be set by CSS
          }}
        />
      )}
      {particles.slice(0, NUM_PARTICLES_RENDERED).map(p => {
        const age = nowForRender - p.creationTime;
        const opacity = Math.max(0, 1 - age / PARTICLE_LIFESPAN);
        if (opacity === 0) return null; // Don't render if fully faded

        return (
          <div
            key={p.id}
            className="cursor-particle"
            style={{
              transform: `translate(${p.x}px, ${p.y}px)`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              opacity: opacity,
            }}
          />
        );
      })}
    </>
  );
};

export default CursorTrail;
