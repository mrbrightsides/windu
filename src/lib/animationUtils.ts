// Animation utilities for WINDU app

export interface WaterDropAnimation {
  id: string;
  x: number;
  y: number;
  size: number;
  duration: number;
}

/**
 * Generate random water drop animations
 */
export const generateWaterDrops = (count: number): WaterDropAnimation[] => {
  const drops: WaterDropAnimation[] = [];
  
  for (let i = 0; i < count; i++) {
    drops.push({
      id: `drop-${Date.now()}-${i}`,
      x: Math.random() * 100,
      y: -10,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 1000 + 1000,
    });
  }
  
  return drops;
};

/**
 * Generate confetti particles
 */
export interface ConfettiParticle {
  id: string;
  x: number;
  y: number;
  color: string;
  rotation: number;
  size: number;
}

export const generateConfetti = (count: number): ConfettiParticle[] => {
  const colors = [
    '#10b981', // green
    '#3b82f6', // blue
    '#f59e0b', // amber
    '#ef4444', // red
    '#8b5cf6', // purple
    '#ec4899', // pink
  ];
  
  const particles: ConfettiParticle[] = [];
  
  for (let i = 0; i < count; i++) {
    particles.push({
      id: `confetti-${Date.now()}-${i}`,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      size: Math.random() * 10 + 5,
    });
  }
  
  return particles;
};

/**
 * Create pulse animation for water logging
 */
export const createPulseAnimation = (): string => {
  return `
    @keyframes pulse-scale {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.05);
      }
    }
  `;
};

/**
 * Create wave animation for progress bar
 */
export const createWaveAnimation = (): string => {
  return `
    @keyframes wave {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(100%);
      }
    }
  `;
};

/**
 * Create ripple effect
 */
export const createRippleEffect = (x: number, y: number): HTMLElement => {
  const ripple = document.createElement('div');
  ripple.style.position = 'absolute';
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  ripple.style.width = '0px';
  ripple.style.height = '0px';
  ripple.style.borderRadius = '50%';
  ripple.style.background = 'rgba(16, 185, 129, 0.4)';
  ripple.style.transform = 'translate(-50%, -50%)';
  ripple.style.animation = 'ripple 0.6s ease-out';
  ripple.style.pointerEvents = 'none';
  
  return ripple;
};

/**
 * Easing functions for smooth animations
 */
export const easings = {
  easeOutCubic: (t: number): number => 1 - Math.pow(1 - t, 3),
  easeInOutCubic: (t: number): number => 
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeOutElastic: (t: number): number => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : 
      Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
};
