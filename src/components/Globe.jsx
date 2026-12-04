import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

function RotatingSphere({ onSelectRegion }) {
  const meshRef = useRef()
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1
    }
  })

  const handleClick = (event) => {
    event.stopPropagation()
    // Por ahora, solo mostramos un mensaje
    onSelectRegion('Europa (ejemplo)')
  }

  return (
    <mesh ref={meshRef} onClick={handleClick}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshStandardMaterial 
        color="#1a472a" 
        wireframe={false}
        transparent
        opacity={0.8}
      />
    </mesh>
  )
}

function Globe({ onSelectRegion }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      <RotatingSphere onSelectRegion={onSelectRegion} />
      <OrbitControls enableZoom={true} enablePan={false} />
    </Canvas>
  )
}

export default Globe
