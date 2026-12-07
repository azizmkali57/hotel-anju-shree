import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const MOTION_EASE = {
  editorial: 'power3.out',
  reveal: 'power4.out',
  smooth: 'power2.out',
  expo: 'expo.out',
} as const;

export const MOTION_MEDIA = {
  desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
  tablet:
    '(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
  motionSafe: '(prefers-reduced-motion: no-preference)',
} as const;

export { gsap, ScrollTrigger };
