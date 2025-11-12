import { ScrollControls, useScroll } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import React, { useRef } from "react";

const Object = () => {
  const objRef = useRef(null);
  const scroll = useScroll();

  useFrame(() => {
    const scrollOffset = scroll.offset;
    if (objRef.current) {
      objRef.current.position.z = -7 + scrollOffset * 10;
    }
  });

  return (
    <mesh ref={objRef} rotation={[0, -1, 0]} position={[0, 0, -5]}>
      <boxGeometry />
      <meshStandardMaterial color={"tomato"} />
    </mesh>
  );
};

const Second = () => {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas>
        <ScrollControls pages={3} damping={0.9}>
          <Object />
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 6, 5]} />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default Second;
