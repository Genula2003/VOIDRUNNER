
import { useGameStore } from '../core/store'
import { motion } from 'framer-motion'

export function MainMenu() {
  const setGameState = useGameStore((state) => state.setGameState)

  return (
    <div className="flex flex-col items-center justify-center h-full bg-black/60">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-8xl font-black text-cyber-neon neon-text mb-8 italic"
      >
        VOIDRUNNER
      </motion.h1>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setGameState('SAFEHOUSE')}
        className="px-12 py-4 bg-cyber-neon text-white font-bold rounded-full neon-border text-2xl"
      >
        ENTER THE VOID
      </motion.button>
    </div>
  )
}
