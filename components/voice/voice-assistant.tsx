"use client"

import { useState, useRef, useEffect, useCallback, useMemo } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { VoiceButton, type VoiceStatus } from "./voice-button"
import { MessageBubble, type Message } from "@/components/chat/message-bubble"
import { QuickActions } from "@/components/chat/quick-actions"
import { ChatInput } from "@/components/chat/chat-input"
import { Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"

export function VoiceAssistant() {
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("idle")
  const [ttsEnabled, setTtsEnabled] = useState(true)
  // biome-ignore lint: any needed for cross-browser compat
  const recognitionRef = useRef<any>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null)

  const transport = useMemo(
    () => new DefaultChatTransport({ api: "/api/chat" }),
    [],
  )

  const { messages, sendMessage, status } = useChat({ transport })

  const isLoading = status === "streaming" || status === "submitted"

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // TTS
  const speakText = useCallback(
    (text: string) => {
      if (!ttsEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = "es-PE"
      utterance.rate = 0.95
      utterance.pitch = 1.0
      synthRef.current = utterance
      utterance.onstart = () => setVoiceStatus("speaking")
      utterance.onend = () => setVoiceStatus("idle")
      utterance.onerror = () => setVoiceStatus("idle")
      window.speechSynthesis.speak(utterance)
    },
    [ttsEnabled],
  )

  // Watch for new assistant messages to speak
  useEffect(() => {
    if (status === "ready" && messages.length > 0) {
      const lastMsg = messages[messages.length - 1]
      if (lastMsg.role === "assistant") {
        const text =
          lastMsg.parts
            ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
            .map((p) => p.text)
            .join("") || ""
        if (text && ttsEnabled) {
          speakText(text)
        }
      }
    }
  }, [status, messages, ttsEnabled, speakText])

  function startListening() {
    // biome-ignore lint: any needed for cross-browser compat
    const w = window as any
    const SpeechRecognitionAPI = w.SpeechRecognition || w.webkitSpeechRecognition
    if (!SpeechRecognitionAPI) {
      setVoiceStatus("error")
      return
    }
    const recognition = new SpeechRecognitionAPI()
    recognition.lang = "es-PE"
    recognition.interimResults = false
    recognition.maxAlternatives = 1
    recognition.onstart = () => setVoiceStatus("listening")
    // biome-ignore lint: any needed
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      if (transcript.trim()) {
        setVoiceStatus("processing")
        sendMessage({ text: transcript })
      }
    }
    recognition.onerror = () => {
      setVoiceStatus("error")
      setTimeout(() => setVoiceStatus("idle"), 2000)
    }
    recognition.onend = () => {
      if (voiceStatus === "listening") {
        setVoiceStatus("idle")
      }
    }
    recognitionRef.current = recognition
    recognition.start()
  }

  function stopListening() {
    recognitionRef.current?.stop()
    setVoiceStatus("idle")
  }

  function handleVoiceToggle() {
    if (voiceStatus === "listening") {
      stopListening()
    } else if (voiceStatus === "idle" || voiceStatus === "error") {
      startListening()
    }
  }

  function handleTextSend(text: string) {
    sendMessage({ text })
  }

  function handleQuickAction(query: string) {
    sendMessage({ text: query })
  }

  // Convert UIMessages to display format
  const displayMessages: Message[] = messages.map((msg) => ({
    id: msg.id,
    role: msg.role as "user" | "assistant",
    content:
      msg.parts
        ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
        .map((p) => p.text)
        .join("") || "",
    timestamp: new Date(),
  }))

  const hasMessages = displayMessages.length > 0

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />

      {/* Messages area */}
      <div className="relative flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-4">
          {!hasMessages ? (
            <WelcomeView
              voiceStatus={isLoading ? "processing" : voiceStatus}
              onVoiceToggle={handleVoiceToggle}
              onQuickAction={handleQuickAction}
              isLoading={isLoading}
              ttsEnabled={ttsEnabled}
              onTtsToggle={() => {
                setTtsEnabled(!ttsEnabled)
                if (ttsEnabled) window.speechSynthesis?.cancel()
              }}
            />
          ) : (
            <>
              {displayMessages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}

              {isLoading && displayMessages[displayMessages.length - 1]?.role === "user" && (
                <div className="flex items-center gap-2 self-start rounded-2xl border border-border/50 bg-card/80 px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 150, 300].map((delay) => (
                      <span
                        key={delay}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary"
                        style={{ animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">Procesando...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </div>

      {/* Input area - only shows when chat is active */}
      {hasMessages && (
        <div className="relative border-t border-border/50 glass px-4 py-4">
          <div className="mx-auto flex max-w-3xl items-end gap-3">
            {/* Mini voice button */}
            <button
              type="button"
              onClick={handleVoiceToggle}
              disabled={isLoading}
              aria-label="Hablar"
              className={cn(
                "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                voiceStatus === "listening"
                  ? "bg-primary text-primary-foreground shadow-[0_0_15px_hsl(0_72%_51%/0.3)]"
                  : "bg-secondary text-muted-foreground hover:bg-secondary hover:text-foreground",
              )}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
              </svg>
            </button>

            {/* TTS toggle */}
            <button
              type="button"
              onClick={() => {
                setTtsEnabled(!ttsEnabled)
                if (ttsEnabled) window.speechSynthesis?.cancel()
              }}
              aria-label={ttsEnabled ? "Desactivar voz" : "Activar voz"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {ttsEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            {/* Text input */}
            <div className="flex-1">
              <ChatInput onSend={handleTextSend} disabled={isLoading} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---- Welcome View ---- */
function WelcomeView({
  voiceStatus,
  onVoiceToggle,
  onQuickAction,
  isLoading,
  ttsEnabled,
  onTtsToggle,
}: {
  voiceStatus: VoiceStatus
  onVoiceToggle: () => void
  onQuickAction: (query: string) => void
  isLoading: boolean
  ttsEnabled: boolean
  onTtsToggle: () => void
}) {
  return (
    <div className="flex flex-col items-center gap-10 py-6">
      {/* Hero section */}
      <div className="flex flex-col items-center gap-6 text-center">
        {/* Animated logo mark */}
        <div className="relative animate-float">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 shadow-[0_0_30px_hsl(217_91%_60%/0.15)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-primary"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"
              />
            </svg>
          </div>
          {/* Corner dots */}
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary/40 animate-pulse" />
          <span className="absolute -bottom-1 -left-1 h-1.5 w-1.5 rounded-full bg-primary/25 animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground text-balance">
            Asistente Inteligente UCSP
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Departamento de Computacion. Habla o escribe para consultar oficinas, contactos, programas y servicios.
          </p>
        </div>
      </div>

      {/* Voice button section */}
      <div className="flex flex-col items-center gap-3">
        <VoiceButton status={voiceStatus} onClick={onVoiceToggle} disabled={isLoading} />

        {/* TTS toggle */}
        <button
          type="button"
          onClick={onTtsToggle}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-muted-foreground/60 transition-colors hover:text-muted-foreground"
          aria-label={ttsEnabled ? "Desactivar respuestas por voz" : "Activar respuestas por voz"}
        >
          {ttsEnabled ? <Volume2 className="h-3 w-3" /> : <VolumeX className="h-3 w-3" />}
          <span>{ttsEnabled ? "Respuestas por voz activas" : "Respuestas por voz inactivas"}</span>
        </button>
      </div>

      {/* Divider */}
      <div className="flex w-full max-w-md items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border/50" />
        <span className="text-xs text-muted-foreground/40">o elige una opcion</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border/50" />
      </div>

      {/* Quick actions */}
      <div className="w-full max-w-lg">
        <QuickActions onSelect={onQuickAction} />
      </div>

      {/* Text input at bottom */}
      <div className="w-full max-w-lg">
        <ChatInput onSend={(text) => onQuickAction(text)} disabled={isLoading} />
      </div>
    </div>
  )
}
