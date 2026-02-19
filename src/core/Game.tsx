
import { Sky, Environment, ContactShadows, Stars, Loader } from '@react-three/drei'
import { Effects } from './Effects'
import { World } from '../world/World'
import { Player } from '../player/Player'
import { DroneManager } from '../ai/DroneManager'
import { MissionManager } from '../missions/MissionManager'
import { useGameStore } from './store'

export function Game() {
  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 10, 50]} />

      <Sky sunPosition={[100, 20, 100]} turbidity={0.1} rayleigh={2} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Environment preset="city" />
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} castShadow />

      <World />
      <Player />
      <DroneManager />
      <MissionManager />

      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.4}
        scale={100}
        blur={2}
        far={10}
        resolution={256}
        color="#000000"
      />

      <Effects />
    </>
  )
}
