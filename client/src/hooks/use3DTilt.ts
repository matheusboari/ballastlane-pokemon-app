import { useEffect, useRef } from 'react';

interface Use3DTiltOptions {
  maxTilt?: number;
  scale?: number;
  speed?: number;
  perspective?: number;
}

export const use3DTilt = (options: Use3DTiltOptions = {}) => {
  const {
    maxTilt = 15,
    scale = 1.04,
    speed = 200,
    perspective = 500,
  } = options;

  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const parent = element.parentElement;
    if (parent) {
      parent.style.perspective = `${perspective}px`;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const elementWidth = rect.width;
      const elementHeight = rect.height;

      const xPos = e.clientX - rect.left;
      const yPos = e.clientY - rect.top;

      const xRotation = maxTilt * ((xPos - elementWidth / 2) / elementWidth);
      const yRotation = maxTilt * ((yPos - elementHeight / 2) / elementHeight);

      const transform = `scale(${scale}) rotateX(${-yRotation}deg) rotateY(${xRotation}deg)`;
      element.style.transform = transform;
      element.style.transition = 'none';
    };

    const handleMouseLeave = () => {
      element.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
      element.style.transition = `transform ${speed}ms ease-out`;
    };

    const handleMouseEnter = () => {
      element.style.transformOrigin = 'center';
      element.style.transformStyle = 'preserve-3d';
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [maxTilt, scale, speed, perspective]);

  return elementRef;
};
