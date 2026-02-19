
import { Drone } from './Drone'
import { WantedSystem } from './WantedSystem'
import { useGameStore } from '../core/store'

export function DroneManager() {
  const { wantedLevel } = useGameStore()

  // Define some patrol paths
  const patrolPaths: [number, number, number][][] = [
    [[20, 15, 20], [40, 15, 20], [40, 15, 40], [20, 15, 40]],
    [[-20, 10, -20], [-40, 10, -20], [-40, 10, -40], [-20, 10, -40]],
    [[30, 20, -30], [50, 20, -30], [50, 20, -50], [30, 20, -50]],
  ]

  return (
    <>
      <WantedSystem />

      {/* Patrol Drones - always present */}
      {patrolPaths.map((path, i) => (
        <Drone
          key={`patrol-${i}`}
          position={path[0]}
          type="patrol"
          path={path}
        />
      ))}

      {/* Hunter Drones - spawn based on wanted level */}
      {wantedLevel >= 2 && (
        <Drone position={[0, 20, 0]} type="hunter" />
      )}
      {wantedLevel >= 3 && (
        <Drone position={[20, 25, 20]} type="hunter" />
      )}
      {wantedLevel >= 4 && (
        <Drone position={[-20, 30, -20]} type="hunter" />
      )}
    </>
  )
}
