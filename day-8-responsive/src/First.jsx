import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useEffect, useRef, useState } from "react";

const Box = ({ deviceType }) => {
  const boxRef = useRef(null);

  useFrame(() => {
    boxRef.current.rotation.x += 0.005;
    boxRef.current.rotation.y += 0.005;
    boxRef.current.rotation.z += 0.005;
  });

  const scale =
    deviceType === "mobile" ? 0.8 : deviceType === "laptop" ? 1.2 : 1.7;

  return (
    <mesh ref={boxRef} castShadow scale={scale} position={[0, 0.9, 0]}>
      <boxGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const Plane = ({ deviceType }) => {
  const scale =
    deviceType === "mobile"
      ? [2, 2, 2]
      : deviceType === "laptop"
      ? [4, 4, 4]
      : [6, 6, 6];

  return (
    <mesh
      //   scale={scale}
      receiveShadow
      position={[0, -0.5, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <planeGeometry args={scale} />
      <meshStandardMaterial color={"#999"} />
    </mesh>
  );
};

const First = () => {
  const [deviceType, setDeviceType] = useState("desktop");

  const getDeviceType = (width) => {
    if (width < 768) return "mobile";
    else if (width < 1024) return "laptop";
    else return "desktop";
  };

  const handleresize = () => {
    const width = window.innerWidth;
    setDeviceType(getDeviceType(width));
  };

  useEffect(() => {
    handleresize();
    window.addEventListener("resize", handleresize);
    return () => window.removeEventListener("resize", handleresize);
  });

  const cameraPosition =
    deviceType === "mobile"
      ? [6, 6, -6]
      : deviceType === "laptop"
      ? [4, 4, -4]
      : [3, 3, -3];

  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas shadows camera={{ position: cameraPosition }}>
        <ambientLight intensity={0.4} />
        <directionalLight castShadow position={[5, 6, 5]} />
        <Box deviceType={deviceType} />
        <Plane deviceType={deviceType} />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default First;
