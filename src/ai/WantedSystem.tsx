
import { useEffect } from 'react'
import { useGameStore } from '../core/store'

export function WantedSystem() {
  const { wantedLevel, setWantedLevel, lastDetectedTime } = useGameStore()

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      const timeSinceDetection = now - lastDetectedTime

      if (timeSinceDetection > 10000 && wantedLevel > 0) {
        // Decrease wanted level slowly if hidden for 10 seconds
        setWantedLevel(Math.max(0, wantedLevel - 0.1))
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [wantedLevel, lastDetectedTime, setWantedLevel])

  return null
}
