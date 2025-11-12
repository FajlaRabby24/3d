import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

const Box = () => {
  const boxRef = useRef(null);

  useFrame(() => {
    boxRef.current.rotation.x += 0.005;
    boxRef.current.rotation.y += 0.005;
    boxRef.current.rotation.z += 0.005;
  });

  return (
    <mesh castShadow ref={boxRef} position={[0, 0.4, 0]}>
      <boxGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const Plane = () => {
  const planeRef = useRef(null);

  useFrame(() => {
    planeRef.current.rotation.z += -0.001;
  });

  return (
    <mesh
      receiveShadow
      ref={planeRef}
      position={[0, -0.5, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color={"#999"} />
    </mesh>
  );
};

const Fifth = () => {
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
        <ambientLight intensity={0.5} />
        <directionalLight castShadow position={[5, 6, 5]} />
        <Box />
        <Plane />
        <OrbitControls autoRotate={true} enableRotate={false} />
      </Canvas>
    </div>
  );
};

export default Fifth;
