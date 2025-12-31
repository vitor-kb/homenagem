import { useEffect, useState } from 'react'

export function useTypewriter(
  text: string,
  start: boolean,
  speed: number
) {
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    if (!start) return

    let index = 0

    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, index + 1))
      index++

      if (index === text.length) {
        clearInterval(interval)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, start, speed])

  return displayedText
}
