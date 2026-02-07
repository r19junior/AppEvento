🔗 Powered by MakerPunks — we build the MVP for you software idea in 21 days for $3000 or less.  
📅 Book a call — cal.com/maker-punks/30min  
🌐 Explore more — https://makerpunks.dev

# software-plan.md

## 1. system overview

Este documento describe el **plan técnico y la arquitectura de software** para un **asistente de voz institucional** de la **Universidad Católica San Pablo (UCSP)**, enfocado en **orientar a estudiantes del Departamento de Computación** hacia los recursos, oficinas y contactos correctos usando información oficial.

El sistema está diseñado como un **asistente de orientación**, no como un sistema transaccional.

## 2. system goals

- Proveer orientación clara y confiable a estudiantes de Computación UCSP.
- Reducir confusión sobre trámites, contactos y ubicaciones.
- Centralizar información oficial en un asistente conversacional.
- Ofrecer una experiencia natural vía voz y texto.
- Ser fácilmente mantenible y extensible.

## 3. scope and constraints

### In scope
- Asistente de voz (speech + texto)
- Orientación académica y administrativa
- Información del Departamento de Computación
- Uso exclusivo de fuentes oficiales UCSP
- Respuestas guiadas (derivación a oficinas/personas)

### Out of scope
- Ejecución de trámites
- Acceso a sistemas internos
- Información no oficial
- Opiniones personales

## 4. high-level architecture

User → ASR → NLP → Decision Engine → Knowledge Base → TTS → User

## 5. core components

- Speech-to-Text (ASR)
- NLP / Intent Detection
- Decision Engine
- Knowledge Base
- Response Generator
- Text-to-Speech (TTS)

## 6. data flow

1. Usuario habla
2. Conversión voz a texto
3. Detección de intención
4. Consulta a base de conocimiento
5. Generación de respuesta
6. Conversión a voz

## 7. suggested tech stack

- Node.js / TypeScript
- Rasa / Dialogflow / LLM API
- Google / Azure / Whisper
- React + TailwindCSS (opcional)

## 8. scalability and maintenance

- Datos desacoplados
- Fácil actualización
- Extensible a otros departamentos

## 9. security and ethics

- No almacenar datos personales
- Uso de información pública
- Transparencia institucional

## 10. future extensions

- Panel administrativo
- Multilenguaje
- Analytics

## 11. success criteria

- Orientación correcta
- Alta satisfacción del estudiante
- Fácil mantenimiento
