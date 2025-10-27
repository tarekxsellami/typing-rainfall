import { useState, useRef, useEffect } from 'react';

export const useParticles = (gameStarted, gameOver) => {
  const [particles, setParticles] = useState([]);
  const particleIdCounter = useRef(0);

  const createParticles = (x, y, color, count = 8) => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: particleIdCounter.current++,
        x,
        y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        life: 60,
        maxLife: 60,
        color: '#f97316',
        size: Math.random() * 4 + 2
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  };

  const updateParticles = () => {
    setParticles(prev => 
      prev
        .map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          life: p.life - 1,
          vx: p.vx * 0.98,
          vy: p.vy * 0.98
        }))
        .filter(p => p.life > 0)
    );
  };

  useEffect(() => {
    if (!gameStarted || gameOver) return;
    const interval = setInterval(updateParticles, 16);
    return () => clearInterval(interval);
  }, [gameStarted, gameOver]);

  return { particles, createParticles };
};
