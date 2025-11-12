import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

const Box = () => {
  return (
    <mesh castShadow position={[0, 0.3, 0]}>
      <boxGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const Plane = () => {
  return (
    <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color={"#999"} />
    </mesh>
  );
};

const Fourt = () => {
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
        <directionalLight castShadow position={[5, 6, 5]} />
        <pointLight intensity={0.5} position={[-5, 5, -5]} />
        <Box />
        <Plane />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default Fourt;
