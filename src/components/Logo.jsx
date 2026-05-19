import React, { forwardRef } from 'react';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import logoImage from '../assets/logo.jpg';

const Logo = forwardRef((props, ref) => {
  const texture = useTexture(logoImage);
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group ref={ref} {...props}>
      <mesh>
        {/* Make it look like a physical photo with slight depth */}
        <boxGeometry args={[4, 4, 0.1]} />
        {/* Front face gets the texture, other faces get a generic dark/reflective material */}
        <meshStandardMaterial attach="material-0" color="#333" roughness={0.2} metalness={0.8} />
        <meshStandardMaterial attach="material-1" color="#333" roughness={0.2} metalness={0.8} />
        <meshStandardMaterial attach="material-2" color="#333" roughness={0.2} metalness={0.8} />
        <meshStandardMaterial attach="material-3" color="#333" roughness={0.2} metalness={0.8} />
        <meshStandardMaterial attach="material-4" map={texture} roughness={0.1} metalness={0.5} />
        <meshStandardMaterial attach="material-5" color="#111" roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  );
});

export default Logo;
