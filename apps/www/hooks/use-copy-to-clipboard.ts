"use client"

import { useEffect, useRef, useState } from "react"

/** Copies text and reports `hasCopied` for `resetMs` so the UI can confirm it. */
export function useCopyToClipboard({
  resetMs = 1600,
}: { resetMs?: number } = {}) {
  const [hasCopied, setHasCopied] = useState(false)
  const resetTimeout = useRef<number>(undefined)

  useEffect(() => () => window.clearTimeout(resetTimeout.current), [])

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return false
    }
    setHasCopied(true)
    window.clearTimeout(resetTimeout.current)
    resetTimeout.current = window.setTimeout(() => setHasCopied(false), resetMs)
    return true
  }

  return { hasCopied, copy }
}
