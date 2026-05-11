import { useEffect, useState } from 'react'
import { LOADING_MESSAGES } from '@/utils/constants'

/**
 * Cycles through LOADING_MESSAGES while isLoading is true.
 * @param {boolean} isLoading
 * @returns {string} Current loading message
 */
export function useLoadingMessages(isLoading) {
  const [currentMessage, setCurrentMessage] = useState(LOADING_MESSAGES[0])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!isLoading) {
      setIndex(0)
      setCurrentMessage(LOADING_MESSAGES[0])
      return
    }

    const interval = setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % LOADING_MESSAGES.length
        setCurrentMessage(LOADING_MESSAGES[next])
        return next
      })
    }, 1400)

    return () => clearInterval(interval)
  }, [isLoading])

  return currentMessage
}
