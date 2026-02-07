import { Header } from "@/components/layout/header"
import { VoiceAssistant } from "@/components/voice/voice-assistant"

export default function Page() {
  return (
    <div className="flex h-dvh flex-col bg-background">
      <Header />
      <VoiceAssistant />
    </div>
  )
}
