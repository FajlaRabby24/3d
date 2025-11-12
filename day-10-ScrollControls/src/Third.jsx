import { ScrollControls, useScroll, useTexture } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

const Object = () => {
  const [colorMap, normalMap, roughnessMap] = useTexture([
    "/stone/color.png",
    "/stone/normal.png",
    "/stone/roughness.png",
  ]);
  const objRef = useRef(null);
  const scroll = useScroll();

  useFrame(() => {
    const scrollOffset = scroll.offset;
    if (objRef.current) {
      objRef.current.rotation.x += 0.004;
      objRef.current.rotation.y += 0.004;
      objRef.current.rotation.z += 0.004;
      objRef.current.position.z = -7 + scrollOffset * 10;
    }
  });

  return (
    <mesh ref={objRef} rotation={[0, 1, 0]}>
      <sphereGeometry />
      <meshStandardMaterial
        // color={"tomato"}
        map={colorMap}
        normalMap={normalMap}
        roughnessMap={roughnessMap}
      />
    </mesh>
  );
};

const Third = () => {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 6, 5]} />
        <ScrollControls pages={4} damping={0.1}>
          <Object />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default Third;
