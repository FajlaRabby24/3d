import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef, useState } from "react";

const Box = () => {
  const [hoverd, setHoverd] = useState(false);

  const boxRef = useRef(null);

  useFrame(() => {
    boxRef.current.rotation.x += 0.005;
    boxRef.current.rotation.y += 0.01;
  });

  return (
    <mesh
      ref={boxRef}
      onPointerOver={() => setHoverd(true)}
      onPointerOut={() => setHoverd(false)}
    >
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color={hoverd ? "red" : "green"} />
    </mesh>
  );
};

const Sphere = () => {
  const sphereRef = useRef(null);

  useFrame(() => {
    sphereRef.current.rotation.x += 0.005;
    sphereRef.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={sphereRef} position={[4, 0, 0]}>
      <sphereGeometry />
      <meshStandardMaterial color={"red"} wireframe />
    </mesh>
  );
};

const Torus = () => {
  const [hoverd, setHoverd] = useState(false);
  const torusRef = useRef(null);

  useFrame(() => {
    torusRef.current.rotation.x += 0.005;
    torusRef.current.rotation.y += 0.01;
  });

  return (
    <mesh
      position={[-4, 0, 0]}
      ref={torusRef}
      onPointerOver={() => setHoverd(true)}
      onPointerOut={() => setHoverd(false)}
    >
      <torusGeometry />
      <meshStandardMaterial color={"red"} wireframe={hoverd ? false : true} />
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
      <Canvas camera={{ position: [0, 0, 7], fov: 75 }}>
        <color attach={"background"} args={["#E7EFC7"]} />
        <ambientLight intensity={0.2} />
        <directionalLight position={[9, 5, 5]} color={`#fff`} />
        <Box />
        <Sphere />
        <Torus />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default First;
