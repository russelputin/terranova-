import { useRef } from "react";
import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";

function AmbientGrid({ activeColor }) {
  const gridRef = useRef(null);

  useFrame((state) => {
    if (!gridRef.current) {
      return;
    }

    gridRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18) * 0.04;
  });

  return (
    <group ref={gridRef} position={[1.05, -0.72, -1]} rotation={[1.35, 0, -0.2]}>
      <gridHelper args={[8, 20, activeColor, "#2f4840"]} />
    </group>
  );
}

function TacticalRig({ activeColor, profileKey }) {
  const rigRef = useRef(null);
  const scannerRef = useRef(null);

  useFrame((state, delta) => {
    if (rigRef.current) {
      rigRef.current.rotation.y += delta * 0.08;
      rigRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.035;
    }

    if (scannerRef.current) {
      scannerRef.current.position.x = Math.sin(state.clock.elapsedTime * 1.4) * 1.25;
      scannerRef.current.material.opacity =
        0.24 + Math.sin(state.clock.elapsedTime * 2.2) * 0.1;
    }
  });

  return (
    <Float floatIntensity={0.55} rotationIntensity={0.18} speed={1.1}>
      <group
        key={profileKey}
        ref={rigRef}
        position={[2.2, 0.24, 0]}
        rotation={[0.04, -0.42, -0.02]}
        scale={0.94}
      >
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.6, 0.18, 0.32]} />
          <meshStandardMaterial color="#27302b" metalness={0.78} roughness={0.24} />
        </mesh>

        <mesh position={[-1.35, -0.28, 0]} rotation={[0, 0, -0.32]}>
          <boxGeometry args={[0.32, 0.95, 0.28]} />
          <meshStandardMaterial color="#202722" metalness={0.65} roughness={0.34} />
        </mesh>

        <mesh position={[0.22, 0.34, 0]} rotation={[0, 0, 1.57]}>
          <cylinderGeometry args={[0.24, 0.24, 1.18, 36]} />
          <meshStandardMaterial color="#343f38" metalness={0.78} roughness={0.2} />
        </mesh>

        <mesh position={[0.22, 0.34, 0]} rotation={[0, 1.57, 0]}>
          <torusGeometry args={[0.38, 0.018, 18, 80]} />
          <meshStandardMaterial
            color={activeColor}
            emissive={activeColor}
            emissiveIntensity={1.25}
            metalness={0.3}
            roughness={0.22}
          />
        </mesh>

        <mesh position={[1.98, 0.02, 0]} rotation={[0, 0, 1.57]}>
          <cylinderGeometry args={[0.08, 0.08, 0.86, 28]} />
          <meshStandardMaterial color="#3c4841" metalness={0.86} roughness={0.18} />
        </mesh>

        <mesh position={[-0.72, -0.22, 0]}>
          <boxGeometry args={[0.75, 0.26, 0.34]} />
          <meshStandardMaterial
            color={activeColor}
            emissive={activeColor}
            emissiveIntensity={0.42}
            metalness={0.35}
            roughness={0.38}
          />
        </mesh>

        <mesh ref={scannerRef} position={[0, 0.02, 0.2]}>
          <boxGeometry args={[0.045, 1.36, 0.02]} />
          <meshBasicMaterial color={activeColor} transparent opacity={0.28} />
        </mesh>
      </group>
    </Float>
  );
}

function TacticalScene({ activeColor, profileKey }) {
  return (
    <div className="scene-canvas" aria-hidden="true">
      <Canvas
        camera={{ fov: 38, position: [0, 0.8, 5.6] }}
        dpr={[1, 1.7]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight color="#d8d8d8" intensity={0.62} />
        <directionalLight color="#ffffff" intensity={2.1} position={[2.5, 4, 3]} />
        <pointLight color={activeColor} intensity={10} position={[1.6, 0.8, 1.8]} />
        <pointLight color="#41d6a4" intensity={2.4} position={[-2, -1.2, 1.4]} />
        <AmbientGrid activeColor={activeColor} />
        <TacticalRig activeColor={activeColor} profileKey={profileKey} />
      </Canvas>
    </div>
  );
}

export default TacticalScene;
