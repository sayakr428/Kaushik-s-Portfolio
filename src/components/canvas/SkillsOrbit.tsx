import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
  "Python", "React", "TypeScript", "TensorFlow", "PyTorch", 
  "Docker", "AWS", "Azure", "Kubernetes", "Git",
  "SQL", "MongoDB", "FastAPI", "Flask", "LangChain",
  "Jenkins", "Ansible", "Terraform", "Linux", "RAG",
  "Numpy", "Pandas", "Scikit-learn", "Grafana", "Tableau"
];

function Word({ children, index }: { children: string, index: number }) {
  const ref = useRef<any>();
  const pos = useMemo(() => {
    const phi = Math.acos(-1 + (2 * index) / skills.length);
    const theta = Math.sqrt(skills.length * Math.PI) * phi;
    return new THREE.Vector3(
      15 * Math.cos(theta) * Math.sin(phi),
      15 * Math.sin(theta) * Math.sin(phi),
      15 * Math.cos(phi)
    );
  }, [index]);

  useFrame(({ camera }) => {
    if (ref.current) {
        ref.current.quaternion.copy(camera.quaternion);
    }
  });

  return (
    <Float position={[pos.x, pos.y, pos.z]} rotation={[0, 0, 0]} speed={1} rotationIntensity={0} floatIntensity={0.5}>
      <Text 
        ref={ref} 
        fontSize={1.2} 
        color="#00f0ff"
        anchorX="center"
        anchorY="middle"
      >
        {children}
      </Text>
    </Float>
  )
}

function Cloud() {
  const group = useRef<any>();
  useFrame((_state, delta) => {
     if (group.current) {
        group.current.rotation.y += delta / 15;
        // group.current.rotation.x = Math.sin(state.clock.elapsedTime / 5) * 0.1;
     }
  });
  
  return (
    <group ref={group}>
      {skills.map((word, i) => <Word key={i} index={i}>{word}</Word>)}
    </group>
  )
}

export const SkillsOrbit = () => {
  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 30], fov: 60 }}>
        <fog attach="fog" args={['#050505', 0, 80]} />
        <Cloud />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}
