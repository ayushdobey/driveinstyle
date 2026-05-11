'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(
  options: {
    trigger?: string | HTMLElement;
    start?: string;
    end?: string;
    scrub?: boolean | number;
    markers?: boolean;
    onEnter?: () => void;
    onLeave?: () => void;
  } = {}
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const trigger = options.trigger || element;

    ScrollTrigger.create({
      trigger,
      start: options.start || 'top center',
      end: options.end || 'bottom center',
      onEnter: options.onEnter,
      onLeave: options.onLeave,
      markers: options.markers || false,
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return ref;
}

export function useRevealAnimation() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1,
        },
      }
    );
  }, []);

  return ref;
}

export function useParallax(offset: number = 100) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    gsap.to(element, {
      y: offset,
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
        markers: false,
      },
    });
  }, []);

  return ref;
}

export function useCountUp(endValue: number, duration: number = 2) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const targets = { val: 0 };

    ScrollTrigger.create({
      trigger: element,
      onEnter: () => {
        gsap.to(targets, {
          val: endValue,
          duration,
          onUpdate: () => {
            setCount(Math.floor(targets.val));
          },
        });
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [endValue, duration]);

  return { ref, count };
}
