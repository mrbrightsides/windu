'use client'

import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps): JSX.Element | null {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [fadeOut, setFadeOut] = useState<boolean>(false);

  useEffect(() => {
    // Start fade out after 2 seconds
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2000);

    // Complete and unmount after fade out animation
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center space-y-6 px-6">
        {/* Animated Water Droplet */}
        <div className="flex justify-center animate-bounce">
          <div className="relative">
            <div className="text-8xl animate-pulse">💧</div>
            {/* Ripple effect */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border-4 border-white/30 animate-ping"></div>
            </div>
          </div>
        </div>

        {/* App Name */}
        <div className="space-y-2 animate-fade-in">
          <h1 className="text-5xl font-bold text-white tracking-tight">
            WINDU-CS
          </h1>
          <div className="h-1 w-32 mx-auto bg-white/50 rounded-full"></div>
          <p className="text-white/90 text-sm font-medium max-w-xs mx-auto leading-relaxed">
            Water Intake Notification &<br />Daily Utility - Calculation System
          </p>
        </div>

        {/* Loading indicator */}
        <div className="flex justify-center space-x-2 pt-4">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>

        {/* Tagline */}
        <p className="text-white/70 text-xs animate-fade-in" style={{ animationDelay: '300ms' }}>
          Tetap terhidrasi, tetap sehat 🌱
        </p>
      </div>
    </div>
  );
}
