
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { Suspense, useState, useEffect } from 'react'
import { useGameStore } from './core/store'
import { Game } from './core/Game'
import { UI } from './ui/UI'
import { MainMenu } from './ui/MainMenu'
import { Safehouse } from './ui/Safehouse'
import { EndScreen } from './ui/EndScreen'
import { Loader } from '@react-three/drei'

export default function App() {
  const { gameState } = useGameStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="w-full h-screen bg-black text-white overflow-hidden">
      {gameState === 'MENU' && <MainMenu />}
      {gameState === 'SAFEHOUSE' && <Safehouse />}
      {(gameState === 'PLAYING' || gameState === 'WIN' || gameState === 'FAIL') && (
        <>
          <Canvas shadows camera={{ position: [0, 5, 10], fov: 75 }}>
            <Suspense fallback={null}>
              <Physics gravity={[0, -20, 0]}>
                <Game />
              </Physics>
            </Suspense>
          </Canvas>
          <UI />
          {(gameState === 'WIN' || gameState === 'FAIL') && <EndScreen />}
        </>
      )}
      <Loader />
    </div>
  )
}
