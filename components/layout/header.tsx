"use client"

import { Info, Radio } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { department } from "@/lib/knowledge-base"

export function Header() {
  const [showInfo, setShowInfo] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 glass">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center rounded-lg bg-primary/10 p-2">
            <Radio className="h-5 w-5 text-primary" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-primary animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-foreground">
              UCSP Assistant
            </h1>
            <p className="text-xs text-muted-foreground">
              Dept. Computacion
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowInfo(!showInfo)}
          aria-label="Informacion del asistente"
          aria-expanded={showInfo}
          className={cn(
            "flex items-center justify-center rounded-lg p-2 transition-colors",
            "hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            showInfo && "bg-secondary"
          )}
        >
          <Info className="h-5 w-5 text-muted-foreground" />
        </button>
      </div>

      {showInfo && (
        <div className="border-t border-border/50 px-4 py-3">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs text-muted-foreground leading-relaxed">
              {department.description}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              <span className="flex items-center gap-1.5 text-primary/80">
                <span className="h-1 w-1 rounded-full bg-primary" />
                {department.campus}
              </span>
              <span className="flex items-center gap-1.5 text-primary/80">
                <span className="h-1 w-1 rounded-full bg-primary" />
                {department.building}
              </span>
              <span className="flex items-center gap-1.5 text-primary/80">
                <span className="h-1 w-1 rounded-full bg-primary" />
                {department.email}
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
