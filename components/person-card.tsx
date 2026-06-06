"use client"

import { MoneyCounter } from "@/components/money-counter"
import type { Person } from "@/lib/people"
import { cn } from "@/lib/utils"

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
}

export function PersonCard({
  person,
  showWorth,
  highlight,
  children,
}: {
  person: Person
  showWorth: boolean
  highlight?: "correct" | "wrong" | null
  children?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-1 flex-col items-center justify-center overflow-hidden px-6 py-12 text-center transition-colors duration-500 md:py-0",
        highlight === "correct" && "bg-accent/15",
        highlight === "wrong" && "bg-destructive/15",
      )}
      style={{
        backgroundImage: `radial-gradient(120% 80% at 50% 0%, ${person.color}40 0%, transparent 60%)`,
      }}
    >
      <div className="flex flex-col items-center gap-5">
        <div
          className="flex size-24 items-center justify-center rounded-full border border-border text-2xl font-bold text-foreground shadow-lg md:size-28"
          style={{ backgroundColor: person.color }}
          aria-hidden="true"
        >
          {initials(person.name)}
        </div>

        <div className="space-y-1">
          <h2 className="text-balance text-2xl font-bold leading-tight tracking-tight md:text-3xl">
            {person.name}
          </h2>
          <p className="text-sm text-muted-foreground">{person.title}</p>
          <p className="text-xs uppercase tracking-widest text-muted-foreground/70">
            {person.country}
          </p>
        </div>

        <div className="flex min-h-24 flex-col items-center justify-center gap-3">
          {showWorth ? (
            <div className="flex flex-col items-center">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Net worth
              </span>
              <span className="text-3xl font-bold md:text-4xl">
                <MoneyCounter target={person.netWorth} />
              </span>
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  )
}
