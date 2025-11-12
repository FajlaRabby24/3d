import { Canvas } from "@react-three/fiber";
import {
  CameraControls,
  OrbitControls,
  ScrollControls,
  useScroll,
} from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function Scene() {
  const meshRef = useRef();
  const scroll = useScroll();
  console.log("scroll", scroll);
  console.log(scroll.offset);

  useFrame(() => {
    const scrollOffset = scroll.offset; // 0 to 1
    if (meshRef.current) {
      meshRef.current.rotation.z += 0.005;
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x += 0.005;
      meshRef.current.position.z = -8 + scrollOffset * 10;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[0, -1, 0]} position={[0, 0, -5]}>
      <boxGeometry />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  );
}

export default function First() {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas>
        <ScrollControls pages={4} damping={0.2}>
          <Scene />
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 6, 5]} />
        </ScrollControls>
      </Canvas>
    </div>
  );
}
