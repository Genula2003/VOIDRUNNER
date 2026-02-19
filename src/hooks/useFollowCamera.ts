
import { useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector3, Euler, Quaternion } from 'three'

export function useFollowCamera() {
  const { camera, gl } = useThree()

  const state = useMemo(() => ({
    phi: 0,
    theta: 0,
    currentPos: new Vector3(),
    currentLookAt: new Vector3(),
  }), [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement === gl.domElement) {
        state.theta -= e.movementX * 0.002
        state.phi -= e.movementY * 0.002
        state.phi = Math.max(-Math.PI / 3, Math.min(Math.PI / 4, state.phi))
      }
    }

    const handleClick = () => {
      gl.domElement.requestPointerLock()
    }

    window.addEventListener('mousemove', handleMouseMove)
    gl.domElement.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      gl.domElement.removeEventListener('click', handleClick)
    }
  }, [gl])

  useFrame((threeState, delta) => {
    const player = threeState.scene.getObjectByName('player')
    if (!player) return

    const playerPos = new Vector3()
    player.getWorldPosition(playerPos)

    // Ideal camera position relative to player
    const idealOffset = new Vector3(0, 3, 6)
    idealOffset.applyEuler(new Euler(state.phi, state.theta, 0))

    const idealPos = playerPos.clone().add(idealOffset)
    const idealLookAt = playerPos.clone().add(new Vector3(0, 1, 0))

    // Smoothly lerp camera position and lookat
    state.currentPos.lerp(idealPos, delta * 10)
    state.currentLookAt.lerp(idealLookAt, delta * 10)

    camera.position.copy(state.currentPos)
    camera.lookAt(state.currentLookAt)
  })

  return { camera }
}
