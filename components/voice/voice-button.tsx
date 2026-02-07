"use client"

import { cn } from "@/lib/utils"
import { Mic, MicOff, Loader2, Volume2 } from "lucide-react"

export type VoiceStatus = "idle" | "listening" | "processing" | "speaking" | "error"

interface VoiceButtonProps {
  status: VoiceStatus
  onClick: () => void
  disabled?: boolean
}

export function VoiceButton({ status, onClick, disabled = false }: VoiceButtonProps) {
  const isListening = status === "listening"
  const isProcessing = status === "processing"
  const isSpeaking = status === "speaking"
  const isError = status === "error"

  const Icon = isProcessing ? Loader2 : isError ? MicOff : isSpeaking ? Volume2 : Mic

  const label = isListening
    ? "Escuchando..."
    : isProcessing
      ? "Procesando..."
      : isSpeaking
        ? "Respondiendo..."
        : isError
          ? "Error - Intenta de nuevo"
          : "Toca para hablar"

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Orbital rings container */}
      <div className="relative flex items-center justify-center">
        {/* Outer orbital ring */}
        <div
          className={cn(
            "absolute h-32 w-32 rounded-full border border-dashed md:h-36 md:w-36",
            isListening
              ? "border-primary/60 animate-orbit"
              : isError
                ? "border-destructive/40 animate-orbit"
                : "border-primary/15 animate-orbit",
            isProcessing && "border-primary/30 animate-orbit",
            isSpeaking && "border-primary/30 animate-orbit",
          )}
        >
          <span
            className={cn(
              "absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full",
              isListening ? "bg-primary" : isError ? "bg-destructive" : "bg-primary/50",
            )}
          />
        </div>

        {/* Inner orbital ring */}
        <div
          className={cn(
            "absolute h-28 w-28 rounded-full border md:h-32 md:w-32",
            isListening
              ? "border-primary/30 animate-orbit-reverse"
              : isError
                ? "border-destructive/20 animate-orbit-reverse"
                : "border-primary/10 animate-orbit-reverse",
          )}
        >
          <span
            className={cn(
              "absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full",
              isListening ? "bg-primary/60" : isError ? "bg-destructive/60" : "bg-primary/30",
            )}
          />
        </div>

        {/* Main button */}
        <button
          type="button"
          onClick={onClick}
          disabled={disabled || isProcessing}
          aria-label={label}
          className={cn(
            "relative z-10 flex items-center justify-center rounded-full transition-all duration-300",
            "h-20 w-20 md:h-24 md:w-24",
            "focus:outline-none focus-visible:ring-4 focus-visible:ring-ring/50",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            // Listening: brighter red glow + pulse
            isListening && "bg-primary text-primary-foreground animate-listen-pulse shadow-[0_0_50px_hsl(0_85%_60%/0.4)]",
            isProcessing && "bg-secondary text-primary",
            isSpeaking && "bg-primary/20 text-primary shadow-[0_0_30px_hsl(0_72%_51%/0.2)]",
            // Error: orange/amber
            isError && "bg-destructive/20 text-destructive",
            // Idle: red button with red glow
            !isListening && !isProcessing && !isSpeaking && !isError && "bg-primary text-primary-foreground shadow-[0_0_40px_hsl(0_72%_51%/0.25)] hover:shadow-[0_0_60px_hsl(0_72%_51%/0.35)] animate-voice-pulse",
          )}
        >
          <Icon className={cn(
            "h-8 w-8 md:h-9 md:w-9",
            isProcessing && "animate-spin",
          )} />
        </button>
      </div>

      {/* Status label */}
      <span className={cn(
        "text-sm font-medium tracking-wide",
        isListening ? "text-primary" : isError ? "text-destructive" : "text-muted-foreground",
      )}>
        {label}
      </span>

      {/* Audio visualizer */}
      {isListening && <AudioVisualizer />}
    </div>
  )
}

function AudioVisualizer() {
  const bars = [0, 0.08, 0.16, 0.24, 0.32, 0.4, 0.32, 0.24, 0.16, 0.08, 0]
  return (
    <div className="flex items-center gap-0.5 h-8" role="img" aria-label="Visualizador de audio activo">
      {bars.map((delay, i) => (
        <div
          key={i}
          className="w-1 rounded-full bg-primary animate-voice-wave"
          style={{
            height: "100%",
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  )
}
