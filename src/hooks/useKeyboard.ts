import { useEffect, useState } from 'react'
import { useGameStore } from '../core/store'

export const useKeyboard = () => {
  const [actions, setActions] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
    sprint: false,
    slide: false,
    interact: false,
  })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW': setActions((prev) => ({ ...prev, forward: true })); break
        case 'KeyS': setActions((prev) => ({ ...prev, backward: true })); break
        case 'KeyA': setActions((prev) => ({ ...prev, left: true })); break
        case 'KeyD': setActions((prev) => ({ ...prev, right: true })); break
        case 'Space': setActions((prev) => ({ ...prev, jump: true })); break
        case 'ShiftLeft': setActions((prev) => ({ ...prev, sprint: true })); break
        case 'ControlLeft': setActions((prev) => ({ ...prev, slide: true })); break
        case 'KeyE': setActions((prev) => ({ ...prev, interact: true })); break
        case 'F1': e.preventDefault(); useGameStore.getState().toggleDebug(); break
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW': setActions((prev) => ({ ...prev, forward: false })); break
        case 'KeyS': setActions((prev) => ({ ...prev, backward: false })); break
        case 'KeyA': setActions((prev) => ({ ...prev, left: false })); break
        case 'KeyD': setActions((prev) => ({ ...prev, right: false })); break
        case 'Space': setActions((prev) => ({ ...prev, jump: false })); break
        case 'ShiftLeft': setActions((prev) => ({ ...prev, sprint: false })); break
        case 'ControlLeft': setActions((prev) => ({ ...prev, slide: false })); break
        case 'KeyE': setActions((prev) => ({ ...prev, interact: false })); break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  return actions
}
