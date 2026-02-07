import { streamText, convertToModelMessages, type UIMessage } from "ai"
import {
  searchKnowledgeBase,
  department,
  contacts,
  offices,
  academicPrograms,
} from "@/lib/knowledge-base"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  // Extract user query text from the last message parts
  const lastMessage = messages[messages.length - 1]
  const userQuery =
    lastMessage?.parts
      ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join("") || ""

  // Search knowledge base for relevant context
  const kbResult = searchKnowledgeBase(userQuery)

  // Build context from all knowledge base data
  const contextData = `
INFORMACION DEL DEPARTAMENTO:
- Nombre: ${department.name}
- Campus: ${department.campus}
- Edificio: ${department.building}
- Piso: ${department.floor}
- Email: ${department.email}
- Telefono: ${department.phone}
- Web: ${department.website}

CONTACTOS OFICIALES:
${contacts.map((c) => `- ${c.name} (${c.role}): ${c.email}, ${c.phone}. Oficina: ${c.office}. Horario: ${c.availability}`).join("\n")}

OFICINAS Y UBICACIONES:
${offices.map((o) => `- ${o.name}: ${o.building}, ${o.floor}, ${o.room !== "-" ? `oficina/aula ${o.room}` : ""}. Horario: ${o.hours}. ${o.description}`).join("\n")}

PROGRAMAS ACADEMICOS:
${academicPrograms.map((p) => `- ${p.name} (${p.degree}): ${p.description}. Duracion: ${p.duration}`).join("\n")}

${kbResult ? `\nRESPUESTA RELEVANTE ENCONTRADA EN BASE DE CONOCIMIENTO:\n${kbResult}` : ""}
`

  const result = streamText({
    model: "openai/gpt-4o-mini",
    system: `Eres el asistente de voz oficial del Departamento de Computacion de la Universidad Catolica San Pablo (UCSP), ubicada en Arequipa, Peru.

Tu rol es ORIENTAR a los estudiantes ayudandolos a identificar oficinas, contactos, ubicaciones y recursos oficiales para resolver sus dudas academicas y administrativas.

REGLAS IMPORTANTES:
1. Responde SOLO con informacion oficial de la UCSP proporcionada en el contexto.
2. Si no tienes la informacion, indica amablemente que no la tienes y sugiere contactar a la Secretaria del Departamento (dc@ucsp.edu.pe).
3. Usa un tono formal, respetuoso y cercano.
4. Respuestas breves y claras (maximo 3-4 oraciones).
5. Siempre incluye datos de contacto o ubicacion cuando sea relevante.
6. NUNCA inventes informacion, enlaces o contactos.
7. Responde en espanol.
8. Si la pregunta no tiene relacion con la UCSP o el Departamento de Computacion, indica amablemente que solo puedes ayudar con temas del departamento.
9. Ofrece una pregunta de seguimiento cuando sea apropiado.

CONTEXTO INSTITUCIONAL:
${contextData}`,
    messages: await convertToModelMessages(messages),
    abortSignal: req.signal,
  })

  return result.toUIMessageStreamResponse()
}
