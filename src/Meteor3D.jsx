
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF, Environment, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function MeteorModel() {
  const group = useRef()
  const { scene } = useGLTF('/models/meteorito.glb')

  useFrame((state, delta) => {
    if (!group.current) return

    // Rotación tridimensional
    group.current.rotation.x += delta * 0.65
    group.current.rotation.y += delta * 1.1
    group.current.rotation.z += delta * 0.35

    // Movimiento flotante
    group.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.5) * 0.12
  })

  return (
    <group ref={group} scale={1.5}>
      <primitive object={scene} />
    </group>
  )
}

function MeteorScene() {
  return (
    <>
      <ambientLight intensity={0.5} />

      <pointLight
        position={[2, 3, 4]}
        color="#ffb347"
        intensity={35}
        distance={15}
      />

      <pointLight
        position={[-3, -2, -3]}
        color="#e64b08"
        intensity={20}
        distance={12}
      />

      <MeteorModel />

      <Sparkles
        count={120}
        scale={5}
        size={3}
        speed={0.8}
        color="#ffb347"
      />

      <Environment preset="night" />
    </>
  )
}

export default function Meteor3D() {
  return (
    <div className="meteor-3d">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <MeteorScene />
      </Canvas>
    </div>
  )
}
