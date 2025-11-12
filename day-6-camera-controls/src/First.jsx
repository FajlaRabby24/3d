import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";

const TorusKnot = () => {
  return (
    <mesh>
      <torusKnotGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const Sphere = () => {
  return (
    <mesh>
      <sphereGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const First = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Canvas camera={{ position: [3, 3, -3] }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 6, 5]} />
        <TorusKnot />
        {/* <Sphere /> */}
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default First;
