import { CameraControls, OrbitControls } from "@react-three/drei";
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
    <mesh ref={boxRef}>
      <boxGeometry />
      <meshStandardMaterial color={"#670D2F"} />
    </mesh>
  );
};

const Plane = () => {
  const planeRef = useRef(null);

  useFrame(() => {
    planeRef.current.rotation.z += -0.003;
  });

  return (
    <mesh ref={planeRef} position={[0, -1, -2]} rotation={[-1, 0, 0]}>
      <planeGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={"#CAE8BD"} />
    </mesh>
  );
};

const First = () => {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <color attach={"background"} args={[`#FFF2EB`]} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[9, 5, 5]} color={`#FFFDF6`} />
        <Box />
        <Plane />
        <CameraControls makeDefault />
      </Canvas>
    </div>
  );
};

export default First;
