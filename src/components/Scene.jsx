import React, { useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import Logo from './Logo';
import AntigravityEnvironment from './Environment';

export default function Scene() {
  const logoRefs = {
    hero: useRef(),
    feature1: useRef(),
    feature2: useRef(),
    feature3: useRef()
  };
  const envRef = useRef();

  // Initialize GSAP scroll animations
  useScrollAnimation(logoRefs, envRef);

  return (
    <group>
      {/* Main hero logo */}
      <Logo ref={logoRefs.hero} position={[0, 0, 0]} />
      
      {/* Feature logos - initially hidden or positioned out of view */}
      <Logo ref={logoRefs.feature1} position={[-20, -20, -20]} scale={0.8} />
      <Logo ref={logoRefs.feature2} position={[20, -20, -20]} scale={0.8} />
      <Logo ref={logoRefs.feature3} position={[0, -20, -20]} scale={0.8} />

      <AntigravityEnvironment ref={envRef} />
    </group>
  );
}
