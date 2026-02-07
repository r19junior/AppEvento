"use client"

import React from "react"

import { quickActions } from "@/lib/knowledge-base"
import { MapPin, Mail, GraduationCap, Monitor, FileText, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ElementType> = {
  "map-pin": MapPin,
  mail: Mail,
  "graduation-cap": GraduationCap,
  monitor: Monitor,
  "file-text": FileText,
  "book-open": BookOpen,
}

interface QuickActionsProps {
  onSelect: (query: string) => void
}

export function QuickActions({ onSelect }: QuickActionsProps) {
  return (
    <div className="flex w-full flex-col gap-3">
      <p className="px-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground/60">
        Consultas frecuentes
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {quickActions.map((action) => {
          const Icon = iconMap[action.icon] || MapPin
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => onSelect(action.query)}
              className={cn(
                "group relative flex flex-col items-start gap-2 overflow-hidden rounded-xl border border-border/50 p-3 text-left",
                "bg-card/50 transition-all duration-300",
                "hover:border-primary/30 hover:bg-primary/5 hover:shadow-[0_0_20px_hsl(217_91%_60%/0.06)]",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
            >
              {/* Subtle top gradient on hover */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent transition-all duration-300 group-hover:via-primary/40" />

              <div className="flex items-center justify-center rounded-lg bg-primary/10 p-2 transition-colors group-hover:bg-primary/15">
                <Icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <span className="text-sm font-medium text-foreground">{action.label}</span>
                <span className="mt-0.5 block text-xs leading-tight text-muted-foreground">
                  {action.description}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
