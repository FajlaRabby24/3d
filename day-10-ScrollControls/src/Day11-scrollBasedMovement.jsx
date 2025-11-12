import { ScrollControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React, { useRef } from "react";

const ScrollObject = () => {
  const ref = useRef(null);

  return (
    <mesh ref={ref} rotation={[0, 1, 0]}>
      <boxGeometry />
      <meshStandardMaterial color={"orange"} />
    </mesh>
  );
};

const ScrollBasedMovement = () => {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <Canvas>
        <ambientLight />
        <directionalLight position={[2, 2, 2]} />
        <ScrollControls pages={2} damping={0.1}>
          <ScrollObject />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default ScrollBasedMovement;
