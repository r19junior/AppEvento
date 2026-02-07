"use client"

import { cn } from "@/lib/utils"
import { Bot, User } from "lucide-react"

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isAssistant = message.role === "assistant"

  return (
    <div
      className={cn(
        "flex gap-3 max-w-[90%] md:max-w-[80%]",
        isAssistant ? "self-start" : "self-end flex-row-reverse",
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
          isAssistant
            ? "bg-primary/10 text-primary"
            : "bg-secondary text-muted-foreground",
        )}
        aria-hidden="true"
      >
        {isAssistant ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
      </div>

      {/* Bubble */}
      <div
        className={cn(
          "rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isAssistant
            ? "border border-border/50 bg-card text-foreground"
            : "bg-primary text-primary-foreground",
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        <time
          className="mt-2 block text-xs opacity-40"
          dateTime={message.timestamp.toISOString()}
        >
          {message.timestamp.toLocaleTimeString("es-PE", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>
    </div>
  )
}
