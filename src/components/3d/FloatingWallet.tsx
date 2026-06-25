import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, RoundedBox, Stars, Grid } from '@react-three/drei';
import * as THREE from 'three';

function WalletModel() {
  const group = useRef<THREE.Group>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates from -1 to 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      
      targetRotation.current.x = y * 0.2;
      targetRotation.current.y = x * 0.3;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (!group.current) return;
    
    // Smoothly interpolate current rotation towards target rotation
    group.current.rotation.x += (targetRotation.current.x - group.current.rotation.x) * 0.05;
    group.current.rotation.y += (targetRotation.current.y - group.current.rotation.y) * 0.05;
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Hardware Wallet Body */}
        <RoundedBox args={[3.2, 5, 0.5]} radius={0.2} smoothness={4}>
          <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
        </RoundedBox>
        
        {/* Screen */}
        <RoundedBox args={[2.6, 2.2, 0.52]} position={[0, 0.8, 0]} radius={0.1} smoothness={4}>
          <meshStandardMaterial color="#050505" metalness={0.9} roughness={0.1} />
        </RoundedBox>

        {/* Screen Glow / Content */}
        <mesh position={[0, 0.8, 0.27]}>
          <planeGeometry args={[2.4, 2]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.1} />
        </mesh>
        
        {/* Shield Icon approximation on screen */}
        <mesh position={[0, 1, 0.27]}>
          <circleGeometry args={[0.3, 32]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.8} />
        </mesh>
        <mesh position={[0, 1, 0.28]}>
          <circleGeometry args={[0.2, 32]} />
          <meshBasicMaterial color="#050505" />
        </mesh>

        {/* D-Pad / Controls */}
        {/* Center Button */}
        <mesh position={[0, -1.2, 0.26]}>
          <circleGeometry args={[0.5, 32]} />
          <meshStandardMaterial color="#8b5cf6" metalness={0.4} roughness={0.4} emissive="#8b5cf6" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, -1.2, 0.27]}>
          <circleGeometry args={[0.35, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Side buttons */}
        <RoundedBox args={[0.8, 0.2, 0.52]} position={[0, -2.2, 0]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#222" metalness={0.8} roughness={0.2} />
        </RoundedBox>

        {/* Side Accent line */}
        <mesh position={[1.61, 0, 0]}>
          <boxGeometry args={[0.02, 3, 0.1]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>
      </Float>
    </group>
  );
}

export function FloatingWallet() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 12], fov: 45 }}>
        <color attach="background" args={['#020202']} />
        <fog attach="fog" args={['#020202', 10, 25]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
        
        {/* Cyber Environment */}
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        <Grid 
          position={[0, -5, 0]} 
          args={[50, 50]} 
          cellSize={1} 
          cellThickness={1} 
          cellColor="#8b5cf6" 
          sectionSize={5} 
          sectionThickness={1.5} 
          sectionColor="#7c3aed" 
          fadeDistance={25}
          fadeStrength={1}
        />

        {/* Adjust position to offset it to the right on desktop, or center on mobile */}
        <group position={[0, 0, 0]} rotation={[0.2, -0.3, 0]}>
          <WalletModel />
        </group>
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
