
import { useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGameStore } from '../core/store'
import { CONTRACTS } from './contracts'
import { Vector3 } from 'three'
import { Html } from '@react-three/drei'
import { useKeyboard } from '../hooks/useKeyboard'

export function MissionManager() {
  const { gameState, setGameState, addCredits, playerPosition } = useGameStore()
  const { interact } = useKeyboard()
  const [activeContract, setActiveContract] = useState(CONTRACTS[0])
  const [missionState, setMissionState] = useState<'PICKUP' | 'DELIVERY' | 'IDLE'>('IDLE')
  const [timer, setTimer] = useState(0)

  useEffect(() => {
    if (gameState === 'PLAYING') {
      setMissionState('PICKUP')
      setTimer(60)
    }
  }, [gameState])

  useFrame((_, delta) => {
    if (gameState !== 'PLAYING') return

    if (timer > 0) {
      setTimer(prev => prev - delta)
    } else {
      setGameState('FAIL')
    }

    const playerPosVec = new Vector3(...playerPosition)

    if (missionState === 'PICKUP') {
      const pickupPos = new Vector3(...activeContract.pickupPos)
      if (playerPosVec.distanceTo(pickupPos) < 3) {
        if (interact) {
          setMissionState('DELIVERY')
        }
      }
    } else if (missionState === 'DELIVERY') {
      const deliveryPos = new Vector3(...activeContract.deliveryPos)
      if (playerPosVec.distanceTo(deliveryPos) < 3) {
        addCredits(activeContract.reward)
        setGameState('WIN')
        setMissionState('IDLE')
      }
    }
  })

  return (
    <>
      {missionState === 'PICKUP' && (
        <Marker
          position={activeContract.pickupPos}
          label="PICKUP (E)"
          color="#00ffff"
          active={new Vector3(...playerPosition).distanceTo(new Vector3(...activeContract.pickupPos)) < 3}
        />
      )}
      {missionState === 'DELIVERY' && (
        <Marker
          position={activeContract.deliveryPos}
          label="DELIVER"
          color="#bc00ff"
          active={new Vector3(...playerPosition).distanceTo(new Vector3(...activeContract.deliveryPos)) < 3}
        />
      )}
    </>
  )
}

function Marker({ position, label, color, active }: { position: [number, number, number], label: string, color: string, active?: boolean }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[1.5, 1.5, 0.1, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={active ? 10 : 2}
          transparent
          opacity={0.5}
        />
      </mesh>
      <Html center position={[0, 2, 0]}>
        <div className={`px-2 py-1 border rounded text-[10px] font-bold text-white whitespace-nowrap transition-all ${active ? 'bg-cyber-neon border-white scale-110' : 'bg-black/80 border-white/20'}`}>
          {label}
        </div>
      </Html>
    </group>
  )
}
