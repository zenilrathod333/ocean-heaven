import { useRef, useEffect, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export default function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Reveal: Fluid 3D lift & opacity fade with responsive instant trigger
      const reveals = el.querySelectorAll('[data-reveal]');
      reveals.forEach((reveal, idx) => {
        gsap.fromTo(
          reveal,
          {
            opacity: 0,
            y: isMobile ? 18 : 28,
            scale: 0.99,
            force3D: true,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            delay: (idx % 4) * 0.03,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: reveal,
              start: 'top 94%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 2. Expanding Gold Accent Lines on Section Entrance
      const goldLines = el.querySelectorAll('.bg-gradient-to-r.from-transparent.via-gold-400');
      goldLines.forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, opacity: 0, transformOrigin: 'center center' },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: line,
              start: 'top 95%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      if (isMobile) return;

      // 3. Parallax: Ultra-smooth y-shift with snappy scrub
      const parallaxEls = el.querySelectorAll('[data-parallax]');
      parallaxEls.forEach((pEl) => {
        const speed = parseFloat(pEl.getAttribute('data-parallax-speed') || '0.2');
        gsap.to(pEl, {
          yPercent: -speed * 40,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: pEl.closest('section') || pEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.35,
          },
        });
      });

      // 4. Zoom: Smooth scale & opacity reveal
      const zoomEls = el.querySelectorAll('[data-zoom]');
      zoomEls.forEach((zEl) => {
        gsap.fromTo(
          zEl,
          { opacity: 0.4, scale: 0.97 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: zEl,
              start: 'top 94%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 5. Blur-to-focus: Crisp de-blur and slide
      const blurEls = el.querySelectorAll('[data-blur]');
      blurEls.forEach((bEl) => {
        gsap.fromTo(
          bEl,
          { opacity: 0, y: 20, filter: 'blur(5px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: bEl,
              start: 'top 94%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 6. Drift: Slide in from direction
      const driftEls = el.querySelectorAll('[data-drift]');
      driftEls.forEach((dEl) => {
        const dir = dEl.getAttribute('data-drift-dir') === 'right' ? 1 : -1;
        gsap.fromTo(
          dEl,
          { x: dir * 35, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: dEl,
              start: 'top 94%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 7. Rotate: Subtle tilt reveal
      const rotateEls = el.querySelectorAll('[data-rotate]');
      rotateEls.forEach((rEl) => {
        gsap.fromTo(
          rEl,
          { opacity: 0, scale: 0.96, rotation: -1.5 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: rEl,
              start: 'top 94%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // 8. Pan: Smooth horizontal scrub
      const panEls = el.querySelectorAll('[data-pan]');
      panEls.forEach((panEl) => {
        const panDir = panEl.getAttribute('data-pan-dir') === 'right' ? 1 : -1;
        gsap.fromTo(
          panEl,
          { x: panDir * 30 },
          {
            x: panDir * -30,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: panEl.closest('section') || panEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id={id} ref={ref} className={`relative ${className}`}>
      {children}
    </section>
  );
}
