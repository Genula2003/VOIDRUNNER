
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Vector3, Group } from 'three'
import { useGameStore } from '../core/store'
import { useRapier } from '@react-three/rapier'

interface DroneProps {
  position: [number, number, number]
  type: 'patrol' | 'hunter'
  path?: [number, number, number][]
}

const PLAYER_POS = new Vector3()
const DRONE_POS = new Vector3()
const DRONE_DIR = new Vector3()
const TO_PLAYER = new Vector3()

export function Drone({ position, type, path = [] }: DroneProps) {
  const group = useRef<Group>(null)
  const [targetIndex, setTargetIndex] = useState(0)
  const { wantedLevel, setWantedLevel, setLastDetectedTime, upgrades } = useGameStore()
  const { world } = useRapier()

  const speed = type === 'patrol' ? 5 : 8
  const detectionRadius = 15 * (1 / upgrades.stealth)
  const visionConeAngle = Math.PI / 3 // 60 degrees

  useFrame((state, delta) => {
    if (!group.current) return

    // Movement
    if (type === 'patrol' && path.length > 0) {
      const target = new Vector3(...path[targetIndex])
      const dist = group.current.position.distanceTo(target)

      if (dist < 1) {
        setTargetIndex((targetIndex + 1) % path.length)
      } else {
        const dir = target.clone().sub(group.current.position).normalize()
        group.current.position.add(dir.multiplyScalar(speed * delta))
        group.current.lookAt(target)
      }
    } else if (type === 'hunter' && wantedLevel >= 2) {
      const player = state.scene.getObjectByName('player')
      if (player) {
        player.getWorldPosition(PLAYER_POS)
        const dir = PLAYER_POS.clone().sub(group.current.position).normalize()
        group.current.position.add(dir.multiplyScalar(speed * delta))
        group.current.lookAt(PLAYER_POS)
      }
    }

    // Detection
    const player = state.scene.getObjectByName('player')
    if (player) {
      player.getWorldPosition(PLAYER_POS)
      group.current.getWorldPosition(DRONE_POS)
      group.current.getWorldDirection(DRONE_DIR)

      TO_PLAYER.subVectors(PLAYER_POS, DRONE_POS)
      const distToPlayer = TO_PLAYER.length()

      if (distToPlayer < detectionRadius) {
        TO_PLAYER.normalize()
        const dot = DRONE_DIR.dot(TO_PLAYER)

        if (dot > Math.cos(visionConeAngle / 2)) {
          // Raycast for Line of Sight
          const ray = world.castRay(
            { origin: DRONE_POS, dir: TO_PLAYER } as any,
            distToPlayer,
            true
          )

          if (ray) {
            if ((ray as any).toi >= distToPlayer - 1) {
              setWantedLevel(Math.min(4, wantedLevel + delta * 0.5))
              setLastDetectedTime(Date.now())
            }
          }
        }
      }
    }

    group.current.position.y += Math.sin(state.clock.elapsedTime * 2) * 0.01
  })

  return (
    <group ref={group} position={position}>
      <mesh castShadow>
        <boxGeometry args={[1, 0.4, 1]} />
        <meshStandardMaterial color={type === 'hunter' ? '#ff0055' : '#5500ff'} />
      </mesh>
      <mesh position={[0, 0, 0.5]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial
          emissive={type === 'hunter' ? '#ff0000' : '#00ffff'}
          emissiveIntensity={2}
        />
      </mesh>
      {[[-0.5, 0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, -0.5]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.2, z]}>
          <cylinderGeometry args={[0.3, 0.3, 0.05, 8]} />
          <meshStandardMaterial color="#222" />
        </mesh>
      ))}
    </group>
  )
}
