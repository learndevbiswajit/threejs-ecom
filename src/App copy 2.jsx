// ==============================
// src/App.jsx
// ==============================
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import SphereCatalog from './components/SphereCatalog/SphereCatalog'
import CameraController from './components/CameraController'
import { useCameraStore } from './store/useCameraStore'

function BackButton() {
  const reset = useCameraStore(state => state.reset)

  return (
    <button
      onClick={reset}
      style={{
        position: 'fixed',
        top: 20,
        left: 20,
        zIndex: 10,
        padding: '10px 16px',
        background: '#111',
        color: '#fff',
        border: '1px solid #333',
        cursor: 'pointer',
      }}
    >
      Back
    </button>
  )
}

export default function App() {
  return (
    <>
      <BackButton />

      <Canvas style={{width:"100vw", height:"100vh"}} camera={{ position: [0, 0, 14], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <CameraController />
        <SphereCatalog />

      <OrbitControls
        enableZoom
        enablePan={false}
        minDistance={8}
        maxDistance={18}
      />
        <Environment preset="studio" />
      </Canvas>
    </>
  )
}
