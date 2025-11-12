import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

const Box = () => {
  const boxRef = useRef(null);

  useFrame(() => {
    boxRef.current.rotation.x += 0.004;
    boxRef.current.rotation.y += 0.004;
  });

  return (
    <mesh ref={boxRef} castShadow receiveShadow position={[0, 0.5, 0]}>
      <boxGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const Ground = () => {
  const groundRef = useRef(null);

  useFrame(() => {
    groundRef.current.rotation.z += -0.002;
  });
  return (
    <mesh
      ref={groundRef}
      receiveShadow
      position={[0, -0.5, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color={"#999"} />
    </mesh>
  );
};

const Second = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Canvas shadows camera={{ position: [3, 3, -3] }}>
        <ambientLight intensity={0.6} />
        <directionalLight castShadow position={[5, 6, 5]} intensity={1} />
        <pointLight intensity={0.5} position={[-5, 5, -5]} />
        <Box />
        <Ground />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default Second;
