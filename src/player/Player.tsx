
import { useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CapsuleCollider, RapierRigidBody, useRapier } from '@react-three/rapier'
import { Vector3, Group } from 'three'
import { useKeyboard } from '../hooks/useKeyboard'
import { useGameStore } from '../core/store'

export function Player() {
  const rigidBody = useRef<RapierRigidBody>(null)
  const group = useRef<Group>(null)
  const { upgrades, setPlayerPosition } = useGameStore()
  const keyboard = useKeyboard()
  const { world } = useRapier()

  const [isGrounded, setIsGrounded] = useState(false)
  const [isWallRunning, setIsWallRunning] = useState(false)
  const [wallRunTime, setWallRunTime] = useState(0)
  const [isSliding, setIsSliding] = useState(false)

  const MAX_WALL_RUN_TIME = 2 * upgrades.wallRun

  useFrame((state, delta) => {
    if (!rigidBody.current) return

    const velocity = rigidBody.current.linvel()
    const pos = rigidBody.current.translation()
    const playerPos = new Vector3(pos.x, pos.y, pos.z)

    // Better Ground Detection
    const rayGround = world.castRay({ origin: playerPos, dir: new Vector3(0, -1, 0) } as any, 1.1, true)
    setIsGrounded(!!rayGround)

    setPlayerPosition([pos.x, pos.y, pos.z])

    const cameraRotation = state.camera.rotation.y

    const moveDir = new Vector3(0, 0, 0)
    if (keyboard.forward) moveDir.z -= 1
    if (keyboard.backward) moveDir.z += 1
    if (keyboard.left) moveDir.x -= 1
    if (keyboard.right) moveDir.x += 1
    moveDir.normalize()
    moveDir.applyAxisAngle(new Vector3(0, 1, 0), cameraRotation)

    const speed = (keyboard.sprint ? 15 : 8) * upgrades.speed
    const targetVelocity = moveDir.multiplyScalar(speed)

    // Jump
    if (keyboard.jump && (isGrounded || isWallRunning)) {
      rigidBody.current.applyImpulse({ x: 0, y: 12 * upgrades.jump, z: 0 }, true)
      setIsGrounded(false)
      setIsWallRunning(false)
    }

    // Wall Run
    if (!isGrounded && keyboard.forward) {
      const leftDir = new Vector3(-1, 0, 0).applyAxisAngle(new Vector3(0, 1, 0), cameraRotation)
      const rightDir = new Vector3(1, 0, 0).applyAxisAngle(new Vector3(0, 1, 0), cameraRotation)
      const rayLeft = world.castRay({ origin: playerPos, dir: leftDir } as any, 1, true)
      const rayRight = world.castRay({ origin: playerPos, dir: rightDir } as any, 1, true)

      if ((rayLeft || rayRight) && wallRunTime < MAX_WALL_RUN_TIME) {
        setIsWallRunning(true)
        setWallRunTime(prev => prev + delta)
        rigidBody.current.setGravityScale(0.1, true)
        targetVelocity.y = Math.max(0, velocity.y)
      } else {
        setIsWallRunning(false)
        rigidBody.current.setGravityScale(1, true)
      }
    } else {
      setIsWallRunning(false)
      setWallRunTime(0)
      rigidBody.current.setGravityScale(1, true)
    }

    // Vault
    if (keyboard.forward && isGrounded) {
      const forwardDir = new Vector3(0, 0, -1).applyAxisAngle(new Vector3(0, 1, 0), cameraRotation)
      const rayForward = world.castRay({ origin: playerPos, dir: forwardDir } as any, 0.7, true)
      if (rayForward && (rayForward as any).toi < 0.7) {
        const rayAbove = world.castRay({ origin: playerPos.clone().add(new Vector3(0, 1, 0)), dir: forwardDir } as any, 0.7, true)
        if (!rayAbove) rigidBody.current.applyImpulse({ x: 0, y: 5, z: 0 }, true)
      }
    }

    // Apply movement
    rigidBody.current.setLinvel({
      x: targetVelocity.x || velocity.x * 0.95,
      y: isWallRunning ? targetVelocity.y : velocity.y,
      z: targetVelocity.z || velocity.z * 0.95
    }, true)

    if (moveDir.length() > 0.1) {
      const targetRotation = Math.atan2(moveDir.x, moveDir.z)
      group.current!.rotation.y = targetRotation
    }

    // Sliding
    if (keyboard.slide && !isSliding && isGrounded) {
      setIsSliding(true)
      rigidBody.current.applyImpulse({ x: targetVelocity.x * 2, y: 0, z: targetVelocity.z * 2 }, true)
      setTimeout(() => setIsSliding(false), 1000)
    }
  })

  return (
    <RigidBody
      ref={rigidBody}
      colliders={false}
      position={[0, 5, 0]}
      enabledRotations={[false, false, false]}
      name="player"
      userData={{ name: 'player' }}
    >
      <CapsuleCollider args={[0.5, 0.5]} />
      <group ref={group}>
        <mesh castShadow>
          <capsuleGeometry args={[0.5, 1, 4, 8]} />
          <meshStandardMaterial color="#bc00ff" />
        </mesh>
        <mesh position={[0, 0.6, 0.3]}>
          <boxGeometry args={[0.6, 0.2, 0.2]} />
          <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} />
        </mesh>
      </group>
    </RigidBody>
  )
}
