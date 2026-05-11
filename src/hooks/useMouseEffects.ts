'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface MousePosition {
  x: number;
  y: number;
}

export function useMousePosition() {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return position;
}

export function useMagneticButton(ref: React.RefObject<HTMLButtonElement>) {
  useEffect(() => {
    const button = ref.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = e.clientX - centerX;
      const distY = e.clientY - centerY;
      const distance = Math.sqrt(distX * distX + distY * distY);

      if (distance < 100) {
        const angle = Math.atan2(distY, distX);
        const moveX = Math.cos(angle) * (100 - distance) * 0.2;
        const moveY = Math.sin(angle) * (100 - distance) * 0.2;

        gsap.to(button, { x: moveX, y: moveY, duration: 0.3 });
      } else {
        gsap.to(button, { x: 0, y: 0, duration: 0.3 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [ref]);
}

export function useHoverDistortion(ref: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseEnter = () => {
      gsap.to(element, {
        skewX: 5,
        skewY: 5,
        duration: 0.3,
      });
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        skewX: 0,
        skewY: 0,
        duration: 0.3,
      });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [ref]);
}
