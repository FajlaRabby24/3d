import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

const Box = () => {
  const boxRef = useRef(null);

  useFrame(() => {
    boxRef.current.rotation.x += 0.006;
    boxRef.current.rotation.y += 0.006;
    boxRef.current.rotation.z += 0.006;
  });

  return (
    <mesh castShadow position={[0, 0.3, 0]} ref={boxRef}>
      <boxGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const Plane = () => {
  const planeRef = useRef(null);

  useFrame(() => {
    planeRef.current.rotation.z += -0.002;
  });

  return (
    <mesh
      ref={planeRef}
      receiveShadow
      position={[0, -0.5, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={[8, 8]} />
      <meshStandardMaterial color={"#999"} />
    </mesh>
  );
};

const Third = () => {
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
        <ambientLight intensity={0.4} />
        <directionalLight castShadow position={[5, 6, 5]} />

        <Box />
        <Plane />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default Third;
