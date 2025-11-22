import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { OrbitControls, Stars } from '@react-three/drei'
import Globe from './components/Earth/Globe'
import Interface from './components/UI/Interface'
import CameraController from './components/Earth/CameraController'
import Markers from './components/Earth/Markers'
import { locations, type Location } from './data/locations'
import './App.css'

function App() {
  const [targetLocation, setTargetLocation] = useState<Location | null>(locations[0]) // Start at Home

  return (
    <div className="app-container">
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Suspense fallback={null}>
            <Stars radius={300} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Globe />
            <Markers currentLocation={targetLocation} />
            <CameraController targetLocation={targetLocation} />
            <OrbitControls enablePan={false} enableZoom={true} minDistance={1.5} maxDistance={5} />
          </Suspense>
        </Canvas>
      </div>
      <Interface onSelectLocation={setTargetLocation} />
    </div>
  )
}

export default App
