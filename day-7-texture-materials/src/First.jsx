import { OrbitControls, useTexture } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";

const Box = () => {
  const [colorMap, normalMap, roughnessMap] = useTexture([
    "/brick/color.png",
    "/brick/normal.png",
    "/brick/roughness.png",
  ]);

  return (
    <mesh>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial
        map={colorMap}
        normalMap={normalMap}
        roughnessMap={roughnessMap}
      />
    </mesh>
  );
};

const First = () => {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas camera={{ position: [3, 3, -3] }}>
        <ambientLight color={"white"} intensity={1.5} />
        {/* <directionalLight
          position={[5, 6, 5]}
          color={"white"}
          intensity={1.5}
        /> */}
        <spotLight position={[5, 5, 5]} />
        <Box />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default First;
