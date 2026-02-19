
import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'

const BUILDING_COUNT = 40

export function World() {
  const buildings = useMemo(() => {
    const data = []
    for (let i = 0; i < BUILDING_COUNT; i++) {
      const x = (Math.random() - 0.5) * 100
      const z = (Math.random() - 0.5) * 100
      const w = 5 + Math.random() * 5
      const h = 5 + Math.random() * 20
      const d = 5 + Math.random() * 5

      data.push({
        position: [x, h / 2, z] as [number, number, number],
        args: [w, h, d] as [number, number, number],
        color: Math.random() > 0.5 ? '#bc00ff' : '#00ffff'
      })
    }
    return data
  }, [])

  const instancedMeshRef = useRef<THREE.InstancedMesh>(null)

  useEffect(() => {
    if (!instancedMeshRef.current) return
    const matrix = new THREE.Matrix4()
    buildings.forEach((b, i) => {
      matrix.compose(
        new THREE.Vector3(...b.position),
        new THREE.Quaternion(),
        new THREE.Vector3(...b.args)
      )
      instancedMeshRef.current!.setMatrixAt(i, matrix)
    })
    instancedMeshRef.current.instanceMatrix.needsUpdate = true
  }, [buildings])

  return (
    <>
      {/* Ground */}
      <RigidBody type="fixed" friction={2}>
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[200, 200]} />
          <meshStandardMaterial color="#050505" roughness={0.1} metalness={0.8} />
        </mesh>
        <CuboidCollider args={[100, 0.1, 100]} position={[0, -0.1, 0]} />
      </RigidBody>

      <instancedMesh
        ref={instancedMeshRef}
        args={[null as any, null as any, BUILDING_COUNT]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.2} metalness={0.9} />
      </instancedMesh>

      {/* Colliders for buildings */}
      {buildings.map((b, i) => (
        <RigidBody key={i} type="fixed" position={b.position}>
          <CuboidCollider args={[b.args[0] / 2, b.args[1] / 2, b.args[2] / 2]} />

          <mesh position={[0, b.args[1] / 2, 0]}>
            <boxGeometry args={[b.args[0] + 0.1, 0.2, b.args[2] + 0.1]} />
            <meshStandardMaterial
              color={b.color}
              emissive={b.color}
              emissiveIntensity={4}
            />
          </mesh>
        </RigidBody>
      ))}

      <Rain />
    </>
  )
}

function Rain() {
  const count = 1000
  const mesh = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const rainData = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * 100,
      y: Math.random() * 50,
      z: (Math.random() - 0.5) * 100,
      speed: 10 + Math.random() * 20
    }))
  }, [])

  useFrame((state, delta) => {
    if (!mesh.current) return
    rainData.forEach((r, i) => {
      r.y -= r.speed * delta
      if (r.y < 0) r.y = 50
      dummy.position.set(r.x, r.y, r.z)
      dummy.updateMatrix()
      mesh.current!.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null as any, null as any, count]}>
      <boxGeometry args={[0.02, 0.5, 0.02]} />
      <meshStandardMaterial color="#00ffff" transparent opacity={0.3} />
    </instancedMesh>
  )
}
