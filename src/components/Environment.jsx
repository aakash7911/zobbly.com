import React, { useRef, useMemo, forwardRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Cloud = ({ position, color }) => {
  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} transparent opacity={0.9} emissive={color} emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[1.2, 0.3, 0.3]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} transparent opacity={0.9} emissive={color} emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-1.2, -0.2, -0.3]}>
        <sphereGeometry args={[1.1, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} transparent opacity={0.9} emissive={color} emissiveIntensity={0.2} />
      </mesh>
    </group>
  );
};

const Tree = ({ position, leafColor }) => {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 1.5, 8]} />
        <meshStandardMaterial color="#1a0b12" roughness={0.9} />
      </mesh>
      {/* Leaves */}
      <mesh position={[0, 0.8, 0]}>
        <coneGeometry args={[1.2, 2.5, 8]} />
        <meshStandardMaterial color={leafColor} roughness={0.4} metalness={0.1} emissive={leafColor} emissiveIntensity={0.1} />
      </mesh>
    </group>
  );
};

const AntigravityEnvironment = forwardRef((props, ref) => {
  const elementsRef = useRef();

  // Palette based on the uploaded logo
  const palette = ['#F92672', '#FF7300', '#9D00FF', '#FF0055'];
  
  const clouds = useMemo(() => Array.from({ length: 30 }).map(() => ({
    pos: [
      (Math.random() - 0.5) * 80,
      (Math.random() - 0.5) * 100 - 20,
      (Math.random() - 0.5) * 40 - 20,
    ],
    color: palette[Math.floor(Math.random() * palette.length)]
  })), []);

  const trees = useMemo(() => Array.from({ length: 30 }).map(() => ({
    pos: [
      (Math.random() - 0.5) * 80,
      (Math.random() - 0.5) * 100 - 20,
      (Math.random() - 0.5) * 40 - 20,
    ],
    color: palette[Math.floor(Math.random() * palette.length)]
  })), []);

  // Continuous subtle floating
  useFrame((state) => {
    if (elementsRef.current) {
      elementsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 2;
      elementsRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={ref} {...props}>
      <group ref={elementsRef}>
        {clouds.map((c, i) => <Cloud key={`cloud-${i}`} position={c.pos} color={c.color} />)}
        {trees.map((t, i) => <Tree key={`tree-${i}`} position={t.pos} leafColor={t.color} />)}
      </group>
    </group>
  );
});

export default AntigravityEnvironment;
