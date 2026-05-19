import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Scene from './components/Scene';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    // Animate the feature content blocks to fade in as they enter the viewport
    const featureContents = gsap.utils.toArray('.feature-content');
    featureContents.forEach((content) => {
      gsap.to(content, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: content,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
        <Canvas shadows camera={{ position: [0, 0, 15], fov: 45 }}>
          {/* Transparent background so index.css gradient shows through */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#F92672" />
          <directionalLight position={[0, 10, -10]} intensity={0.5} color="#FF7300" />
          
          <Scene />
          
          <Environment preset="city" />
        </Canvas>
      </div>

      <div className="scroll-container" ref={scrollContainerRef}>
        <section className="hero-section">
          <h1 className="hero-title">ANTIGRAVITY</h1>
          <p className="hero-subtitle">Experience the next generation of 3D web design.</p>
        </section>

        <section className="feature-section">
          <div className="feature-content" id="feature-1">
            <h2 className="feature-title">Fluid Motion</h2>
            <p className="feature-text">Our logo acts as a dynamic guide, traveling with you through a seamlessly connected 3D space, pointing out what matters most.</p>
          </div>
        </section>

        <section className="feature-section">
          <div className="feature-content" id="feature-2">
            <h2 className="feature-title">Dynamic Environment</h2>
            <p className="feature-text">Immerse yourself in a parallax-driven world where trees and clouds float endlessly, breaking the rules of gravity.</p>
          </div>
        </section>

        <section className="feature-section">
          <div className="feature-content" id="feature-3">
            <h2 className="feature-title">Premium Aesthetics</h2>
            <p className="feature-text">Harnessing the power of React Three Fiber, we deliver a visually stunning experience that commands attention.</p>
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
