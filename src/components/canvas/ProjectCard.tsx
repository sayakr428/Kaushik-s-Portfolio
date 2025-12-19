import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';

interface ProjectCardProps {
  position: [number, number, number];
  project: {
    title: string;
    description: string;
    tech: string[];
    impact: string;
  };
}

export const ProjectCard = ({ position, project }: ProjectCardProps) => {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);
  const targetScale = hovered ? 1.1 : 1;

  useFrame((state, delta) => {
    if (mesh.current) {
        // Smooth scale
        mesh.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 10);
        
        // Idle animation
        if (!hovered) {
             mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
             mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
        } else {
             mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, 0, delta * 10);
             mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, 0, delta * 10);
        }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} position={position}>
      <mesh
        ref={mesh}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
      >
        <boxGeometry args={[3.5, 4.5, 0.1]} />
        <meshStandardMaterial 
            color="#121212" 
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.9}
        />
        
        <Html 
            transform 
            occlude="blending"
            position={[0, 0, 0.06]} 
            className="w-[320px] h-[420px] bg-dark/95 p-6 border border-white/10 flex flex-col items-center justify-center text-center rounded-lg select-none shadow-2xl shadow-primary/10"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <h3 className="text-xl font-bold mb-4 text-primary font-mono">{project.title}</h3>
            
            <div className={`transition-all duration-300 ${hovered ? 'opacity-100 max-h-[300px]' : 'opacity-0 max-h-0 overflow-hidden'}`}>
                <p className="mb-4 text-sm text-gray-300">{project.description}</p>
                <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {project.tech.map(t => (
                        <span key={t} className="text-[10px] bg-white/10 px-2 py-1 rounded border border-white/5 text-secondary">{t}</span>
                    ))}
                </div>
                <p className="text-xs text-green-400 font-bold mt-2">Impact: {project.impact}</p>
            </div>
            
            {!hovered && <p className="text-xs text-gray-500 mt-4 animate-pulse">Hover to reveal</p>}
        </Html>
      </mesh>
    </Float>
  );
};
