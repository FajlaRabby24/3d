import { OrbitControls, useTexture } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";

const Sphere = () => {
  const [colorMap, normalMap, roughnessMap] = useTexture([
    "/brick/color.png",
    "/brick/normal.png",
    "/brick/roughness.png",
  ]);

  return (
    <mesh>
      <sphereGeometry args={[2]} />
      <meshStandardMaterial
        map={colorMap}
        normalMap={normalMap}
        roughnessMap={roughnessMap}
        emissive={"#954C2E"}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
};

const Second = () => {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas camera={{ position: [3, 3, -3] }}>
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 6, 5]}
          color={"white"}
          intensity={1.5}
        />
        <Sphere />
        <OrbitControls />
      </Canvas>
    </div>
  );
};

export default Second;
