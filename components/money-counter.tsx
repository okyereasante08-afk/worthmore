"use client"

import { useEffect, useRef, useState } from "react"

function formatMoney(value: number) {
  // value is in billions
  if (value >= 1) {
    return `$${value.toFixed(1)} B`
  }
  return `$${Math.round(value * 1000)} M`
}

export function MoneyCounter({
  target,
  duration = 1100,
}: {
  target: number
  duration?: number
}) {
  const [value, setValue] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const start = performance.now()
    const animate = (now: number) => {
      const elapsed = now - start
      const t = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(target * eased)
      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate)
      }
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration])

  return (
    <span className="font-mono tabular-nums tracking-tight text-primary">
      {formatMoney(value)}
    </span>
  )
}
