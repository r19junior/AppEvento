"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { Send } from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
  placeholder?: string
}

export function ChatInput({ onSend, disabled = false, placeholder = "Escribe tu consulta..." }: ChatInputProps) {
  const [value, setValue] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }, [value])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue("")
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2">
      <div className="relative flex-1">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className={cn(
            "w-full resize-none rounded-xl border border-border/50 bg-secondary/50 px-4 py-3 text-sm text-foreground",
            "placeholder:text-muted-foreground/50",
            "focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "leading-relaxed transition-colors",
          )}
          aria-label="Campo de texto para consulta"
        />
      </div>
      <button
        type="submit"
        disabled={disabled || !value.trim()}
        aria-label="Enviar mensaje"
        className={cn(
          "flex items-center justify-center rounded-xl p-3",
          "bg-primary text-primary-foreground",
          "shadow-[0_0_15px_hsl(217_91%_60%/0.15)]",
          "hover:bg-primary/90 hover:shadow-[0_0_25px_hsl(217_91%_60%/0.25)] transition-all",
          "disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-none",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        )}
      >
        <Send className="h-4 w-4" />
      </button>
    </form>
  )
}
