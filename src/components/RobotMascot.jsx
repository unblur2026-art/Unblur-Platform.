import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

const RobotMascot = () => {
  const group = useRef();
  
  // Make the robot slowly rotate to follow mouse (placeholder ambient wobble)
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.5) * 0.2;
      group.current.rotation.z = Math.cos(t * 0.3) * 0.05;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={2} floatingRange={[-0.2, 0.2]}>
      <group ref={group} scale={1.2}>
        {/* Head/Body Capsule */}
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.5, 0.8, 32, 32]} />
          <meshPhysicalMaterial 
            color="#ffffff" 
            metalness={0.1} 
            roughness={0.2} 
            clearcoat={1} 
            clearcoatRoughness={0.1} 
          />
        </mesh>
        
        {/* Face Display (Black Visor) */}
        <mesh position={[0, 0.3, 0.45]} rotation={[-0.1, 0, 0]}>
          <capsuleGeometry args={[0.3, 0.2, 32, 32]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#000000" roughness={0.1} />
        </mesh>
        
        {/* Glowing Eyes */}
        <mesh position={[-0.12, 0.3, 0.58]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#00d8ff" />
        </mesh>
        <mesh position={[0.12, 0.3, 0.58]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#00d8ff" />
        </mesh>
        
        {/* Hovering arms */}
        <mesh position={[-0.6, -0.2, 0]} rotation={[0, 0, -0.2]}>
          <capsuleGeometry args={[0.12, 0.5, 16, 16]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0.6, -0.2, 0]} rotation={[0, 0, 0.2]}>
          <capsuleGeometry args={[0.12, 0.5, 16, 16]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.1} roughness={0.2} clearcoat={1} />
        </mesh>

        {/* Magnifying Glass Hold (Right Arm) */}
        <group position={[0.6, -0.4, 0.3]} rotation={[Math.PI / 4, 0, 0]}>
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
            <meshStandardMaterial color="#555555" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <torusGeometry args={[0.15, 0.02, 16, 32]} />
            <meshStandardMaterial color="#aaaaaa" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0.4, 0]} rotation={[Math.PI/2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.01, 32]} />
            <meshPhysicalMaterial color="#00d8ff" transmission={0.9} opacity={0.6} transparent roughness={0} ior={1.5} />
          </mesh>
        </group>
      </group>
    </Float>
  );
};

export default RobotMascot;
