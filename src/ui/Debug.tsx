
import { useGameStore } from '../core/store'
import { useThree } from '@react-three/fiber'
import { useEffect, useState } from 'react'

export function Debug() {
  const { playerPosition, wantedLevel, gameState } = useGameStore()
  const { gl } = useThree()
  const [fps, setFps] = useState(0)

  useEffect(() => {
    let lastTime = performance.now()
    let frames = 0
    const update = () => {
      frames++
      const now = performance.now()
      if (now - lastTime > 1000) {
        setFps(frames)
        frames = 0
        lastTime = now
      }
      requestAnimationFrame(update)
    }
    const handle = requestAnimationFrame(update)
    return () => cancelAnimationFrame(handle)
  }, [])

  return (
    <div className="fixed top-20 left-6 glass-panel p-4 font-mono text-[10px] space-y-1 pointer-events-none">
      <div className="text-cyber-blue font-bold mb-2">DEBUG MODE (F1)</div>
      <div>FPS: {fps}</div>
      <div>POS: {playerPosition[0].toFixed(2)}, {playerPosition[1].toFixed(2)}, {playerPosition[2].toFixed(2)}</div>
      <div>WANTED: {wantedLevel.toFixed(1)}</div>
      <div>STATE: {gameState}</div>
      <div>RESOURCES: {gl.info.render.calls} calls</div>
    </div>
  )
}
