import { useCallback, useEffect, useRef, useState } from 'react'

export function useClipboard(resetDelay = 2600) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const copy = useCallback(
    async (text: string) => {
      if (!text) return false

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text)
        } else {
          const textarea = document.createElement('textarea')
          textarea.value = text
          textarea.setAttribute('readonly', '')
          textarea.style.position = 'fixed'
          textarea.style.opacity = '0'
          document.body.appendChild(textarea)
          textarea.select()
          const copied = document.execCommand('copy')
          textarea.remove()
          if (!copied) throw new Error('copy failed')
        }

        setStatus('copied')
        if (timer.current) window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setStatus('idle'), resetDelay)
        return true
      } catch {
        setStatus('error')
        if (timer.current) window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setStatus('idle'), resetDelay)
        return false
      }
    },
    [resetDelay],
  )

  return { status, copy }
}
