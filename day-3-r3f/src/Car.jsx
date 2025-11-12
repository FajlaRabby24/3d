import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  AccumulativeShadows,
  RandomizedLight,
  Environment,
  CameraControls,
  OrbitControls,
} from "@react-three/drei";
import { useRef } from "react";

export default function App() {
  return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center" }}>
      <div>
        <h1>Hello world</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam,
          necessitatibus alias fugit provident earum quia asperiores, omnis,
          eius cupiditate reiciendis ad! Numquam asperiores molestias voluptates
          debitis mollitia quisquam iusto vel!
        </p>
      </div>
      <Canvas shadows camera={{ position: [5, 6, 5], fov: 35 }}>
        <ambientLight intensity={Math.PI} />
        <Shoe position={[0, 0, 0.85]} />
        <Shoe
          position={[0, 0, -0.85]}
          rotation={[0, 0.5, Math.PI]}
          scale={-1}
        />
        <AccumulativeShadows
          position={[0, -0.5, 0]}
          temporal
          frames={100}
          alphaTest={0.75}
          opacity={0.9}
        >
          <RandomizedLight radius={5} position={[5, 5, -10]} bias={0.001} />
        </AccumulativeShadows>
        <CameraControls />
        {/* <OrbitControls /> */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}

function Shoe(props) {
  const shoeRef = useRef(null);

  const { nodes, materials } = useGLTF("/shoe.gltf");

  useFrame(() => {
    shoeRef.current.rotation.y += -0.002;
  });
  return (
    <group {...props} dispose={null} ref={shoeRef}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe.geometry}
        material={materials.laces}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe_1.geometry}
        material={materials.mesh}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe_2.geometry}
        material={materials.caps}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe_3.geometry}
        material={materials.inner}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe_4.geometry}
        material={materials.sole}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe_5.geometry}
        material={materials.stripes}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe_6.geometry}
        material={materials.band}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.shoe_7.geometry}
        material={materials.patch}
      />
    </group>
  );
}
