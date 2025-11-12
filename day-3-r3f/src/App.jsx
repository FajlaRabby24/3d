import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";
import { OrbitControls } from "@react-three/drei";

const Box = () => {
  const boxRef = useRef(null);

  useFrame(() => {
    boxRef.current.rotation.x += 0.004;
    boxRef.current.rotation.y += 0.004;
    boxRef.current.rotation.z += 0.004;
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
    <mesh ref={planeRef} position={[0, -1, 0]} rotation={[-1, 0, 0]}>
      <planeGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={"#FF9F00"} />
    </mesh>
  );
};

const App = () => {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <color attach={"background"} args={["#537D5D"]} />
        <ambientLight />
        <directionalLight />
        <Box />
        <Plane />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default App;
