import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation(logoRefs, envRef) {
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!logoRefs.hero.current || !envRef.current) return;

      const ctx = gsap.context(() => {
        // Hero Logo Timeline (continuous float down and rotate)
        gsap.to(logoRefs.hero.current.position, {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: ".scroll-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          }
        });
        
        gsap.to(logoRefs.hero.current.rotation, {
          x: Math.PI * 2,
          y: Math.PI * 4,
          z: Math.PI,
          ease: "none",
          scrollTrigger: {
            trigger: ".scroll-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          }
        });

        // Environment Parallax
        gsap.to(envRef.current.position, {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: ".scroll-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
          }
        });

        // Feature 1 Logo
        if (logoRefs.feature1.current) {
          gsap.fromTo(logoRefs.feature1.current.position, 
            { x: -10, y: 15, z: -5 },
            { 
              x: -4, y: 0, z: 0, 
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#feature-1",
                start: "top center",
                end: "bottom center",
                scrub: 1,
              }
            }
          );
          gsap.fromTo(logoRefs.feature1.current.rotation,
            { x: Math.PI, y: -Math.PI, z: 0 },
            { 
              x: 0.1, y: 0.5, z: -0.1,
              ease: "power2.out",
              scrollTrigger: { trigger: "#feature-1", start: "top center", end: "bottom center", scrub: 1 }
            }
          );
        }

        // Feature 2 Logo
        if (logoRefs.feature2.current) {
          gsap.fromTo(logoRefs.feature2.current.position, 
            { x: 10, y: 15, z: -10 },
            { 
              x: 4, y: 0, z: 0, 
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#feature-2",
                start: "top center",
                end: "bottom center",
                scrub: 1,
              }
            }
          );
          gsap.fromTo(logoRefs.feature2.current.rotation,
            { x: -Math.PI, y: Math.PI, z: 0 },
            { 
              x: -0.1, y: -0.5, z: 0.1,
              ease: "power2.out",
              scrollTrigger: { trigger: "#feature-2", start: "top center", end: "bottom center", scrub: 1 }
            }
          );
        }

        // Feature 3 Logo
        if (logoRefs.feature3.current) {
          gsap.fromTo(logoRefs.feature3.current.position, 
            { x: 0, y: 20, z: -15 },
            { 
              x: -4, y: 0, z: 2, 
              ease: "power2.out",
              scrollTrigger: {
                trigger: "#feature-3",
                start: "top center",
                end: "bottom center",
                scrub: 1,
              }
            }
          );
          gsap.fromTo(logoRefs.feature3.current.rotation,
            { x: Math.PI/2, y: Math.PI/2, z: 0 },
            { 
              x: 0, y: 0, z: 0,
              ease: "power2.out",
              scrollTrigger: { trigger: "#feature-3", start: "top center", end: "bottom center", scrub: 1 }
            }
          );
        }
      });

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timeout);
  }, [logoRefs, envRef]);
}
