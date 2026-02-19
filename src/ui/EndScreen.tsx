
import { useGameStore } from '../core/store'
import { motion } from 'framer-motion'

export function EndScreen() {
  const { gameState, setGameState } = useGameStore()
  const isWin = gameState === 'WIN'

  return (
    <div className="flex flex-col items-center justify-center h-full bg-black/80 backdrop-blur-md">
      <motion.h2
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`text-7xl font-black mb-8 ${isWin ? 'text-cyber-blue neon-text' : 'text-red-600'}`}
      >
        {isWin ? 'CONTRACT COMPLETE' : 'CONTRACT FAILED'}
      </motion.h2>

      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => setGameState('SAFEHOUSE')}
        className="px-10 py-4 border border-white/20 text-white rounded hover:bg-white/10 transition-all text-xl"
      >
        RETURN TO SAFEHOUSE
      </motion.button>
    </div>
  )
}
