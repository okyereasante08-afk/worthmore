"use client"

import { useCallback, useEffect, useState } from "react"
import { PersonCard } from "@/components/person-card"
import { Button } from "@/components/ui/button"
import { people, type Person } from "@/lib/people"
import { cn } from "@/lib/utils"

type Phase = "playing" | "revealing" | "over"

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function Game() {
  // Start with the deterministic order so SSR and first client render match,
  // then shuffle after mount to avoid hydration mismatches.
  const [deck, setDeck] = useState<Person[]>(people)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)
  const [phase, setPhase] = useState<Phase>("playing")
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null)

  useEffect(() => {
    setDeck(shuffle(people))
  }, [])

  const left = deck[index]
  const right = deck[index + 1]

  const startNewGame = useCallback(() => {
    setDeck(shuffle(people))
    setIndex(0)
    setScore(0)
    setPhase("playing")
    setLastCorrect(null)
  }, [])

  const handleGuess = useCallback(
    (guess: "higher" | "lower") => {
      if (phase !== "playing" || !left || !right) return
      const correct =
        guess === "higher"
          ? right.netWorth >= left.netWorth
          : right.netWorth <= left.netWorth
      setLastCorrect(correct)
      setPhase("revealing")

      window.setTimeout(() => {
        if (correct) {
          const nextScore = score + 1
          setScore(nextScore)
          setBest((b) => Math.max(b, nextScore))
          const nextIndex = index + 1
          if (nextIndex + 1 >= deck.length) {
            // ran out of cards: reshuffle remainder onto end
            setDeck((d) => [...d, ...shuffle(people)])
          }
          setIndex(nextIndex)
          setPhase("playing")
          setLastCorrect(null)
        } else {
          setBest((b) => Math.max(b, score))
          setPhase("over")
        }
      }, 1600)
    },
    [phase, left, right, score, index, deck.length],
  )

  const revealRight = phase === "revealing" || phase === "over"

  if (!left || !right) return null

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Header */}
      <header className="z-20 flex items-center justify-between border-b border-border/60 px-5 py-4 md:px-8">
        <div className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <span className="text-lg font-black">$</span>
          </div>
          <span className="text-sm font-bold uppercase tracking-[0.2em] md:text-base">
            Worth More
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Stat label="Streak" value={score} />
          <Stat label="Best" value={best} accent />
        </div>
      </header>

      {/* Board */}
      <div className="relative flex flex-1 flex-col md:flex-row">
        <PersonCard person={left} showWorth highlight={null} />

        <PersonCard
          person={right}
          showWorth={revealRight}
          highlight={
            phase === "revealing" || phase === "over"
              ? lastCorrect
                ? "correct"
                : "wrong"
              : null
          }
        >
          <span className="text-sm text-muted-foreground">has a</span>
          <div className="flex flex-col gap-3">
            <Button
              size="lg"
              onClick={() => handleGuess("higher")}
              className="min-w-44 rounded-full text-base font-semibold"
            >
              ▲ Higher net worth
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleGuess("lower")}
              className="min-w-44 rounded-full border-primary/40 bg-transparent text-base font-semibold text-foreground hover:bg-primary hover:text-primary-foreground"
            >
              ▼ Lower net worth
            </Button>
          </div>
          <span className="text-sm text-muted-foreground">
            than {left.name.split(" ")[0]}
          </span>
        </PersonCard>

        {/* Center VS badge */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
          <div className="flex size-14 items-center justify-center rounded-full border-4 border-background bg-primary text-sm font-black uppercase tracking-tight text-primary-foreground shadow-xl md:size-16 md:text-base">
            VS
          </div>
        </div>
      </div>

      {/* Game over overlay */}
      {phase === "over" && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-background/85 px-6 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Game Over
            </p>
            <div className="mt-4 flex items-baseline justify-center gap-2">
              <span className="text-6xl font-black text-primary">{score}</span>
              <span className="text-lg text-muted-foreground">streak</span>
            </div>
            <p className="mt-3 text-pretty text-sm text-muted-foreground">
              {right.name} actually had{" "}
              {right.netWorth >= left.netWorth ? "more" : "less"} than{" "}
              {left.name}. Best streak so far: <span className="font-semibold text-foreground">{best}</span>.
            </p>
            <Button
              size="lg"
              onClick={startNewGame}
              className="mt-6 w-full rounded-full text-base font-semibold"
            >
              Play again
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string
  value: number
  accent?: boolean
}) {
  return (
    <div className="flex flex-col items-end leading-none">
      <span
        className={cn(
          "font-mono text-xl font-bold tabular-nums",
          accent ? "text-primary" : "text-foreground",
        )}
      >
        {value}
      </span>
      <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
    </div>
  )
}
