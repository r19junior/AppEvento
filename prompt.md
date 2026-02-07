Actúa como un **ingeniero de software senior, arquitecto de producto y technical writer** especializado en sistemas de asistencia por voz y documentación profesional.

Tu tarea es **analizar y definir completamente un sistema de asistente de voz institucional** para la **Universidad Católica San Pablo (UCSP)**, enfocado en **orientar a estudiantes del Departamento de Computación**, usando información oficial de la universidad (por ejemplo https://dc.ucsp.edu.pe/).

========================
🎯 OBJETIVO DEL SISTEMA
========================
Diseñar un **asistente de voz inteligente** que ayude a los estudiantes a:
- Saber **a dónde dirigirse** dentro de la UCSP
- Saber **con quién comunicarse**
- Obtener **orientación académica y administrativa**
- Consultar información oficial del Departamento de Computación

El asistente **NO resuelve trámites**, solo **guía correctamente** al estudiante hacia:
- Oficinas
- Autoridades
- Correos institucionales
- Páginas web oficiales

========================
🏫 CONTEXTO INSTITUCIONAL
========================
Universidad: Universidad Católica San Pablo (UCSP)
Departamento foco: Departamento de Computación
Carreras:
- Ciencia de la Computación
- Ciencia de Datos
- Inteligencia Artificial

Ubicación:
- Campus Campiña Paisajista
- Edificio P. José de Acosta
- 4° nivel

Fuentes oficiales:
- https://dc.ucsp.edu.pe/
- Páginas institucionales UCSP
- Correos con dominio @ucsp.edu.pe

========================
📁 ARCHIVOS A GENERAR
========================
Debes generar **TODOS** los siguientes archivos de documentación, cada uno bien estructurado, profesional y claro:

1. software-plan.md
2. mvp-plan.md
3. prd.txt
4. db-design.md
5. style-design.md
6. design-style-plan.md

Cada archivo debe cumplir su propósito específico (ver abajo).

========================
📄 CONTENIDO DE CADA ARCHIVO
========================

--------------------------------
1️⃣ software-plan.md
--------------------------------
Incluye:
- Descripción general del sistema
- Arquitectura del asistente de voz
- Componentes principales:
  - Speech to Text (ASR)
  - NLP / Intent detection
  - Motor de reglas
  - Fuente de conocimiento institucional
  - Text to Speech (TTS)
- Flujo de datos
- Decisiones técnicas
- Stack tecnológico sugerido
- Integraciones futuras

Enfoque: ingeniería y arquitectura.

--------------------------------
2️⃣ mvp-plan.md
--------------------------------
Incluye:
- Objetivo del MVP
- Alcance funcional
- Funciones incluidas y excluidas
- Stack tecnológico
- Timeline de desarrollo por semanas
- Métricas de éxito

Enfoque: ejecución rápida y realista.

--------------------------------
3️⃣ prd.txt
--------------------------------
Incluye:
- Visión del producto
- Objetivos del producto
- Usuarios objetivo
- Problemas que resuelve
- Requisitos funcionales
- Requisitos no funcionales
- Casos de uso
- Intents de voz
- Roadmap del producto
- Métricas clave

Enfoque: producto y negocio.

--------------------------------
4️⃣ db-design.md
--------------------------------
Incluye:
- Diseño lógico de datos
- Entidades principales:
  - Contactos
  - Oficinas
  - Ubicaciones
  - Programas académicos
  - Eventos
- Campos, tipos y relaciones
- Ejemplo de estructura JSON
- Consideraciones de escalabilidad

Nota: aunque el sistema sea frontend/voz, este diseño sirve como **base de conocimiento estructurada**.

--------------------------------
5️⃣ style-design.md
--------------------------------
Incluye:
- Identidad visual
- Paleta de colores institucional
- Tipografías
- Lineamientos de UI
- Estilo del asistente de voz
- Tono institucional
- Accesibilidad

Enfoque: branding y consistencia visual.

--------------------------------
6️⃣ design-style-plan.md
--------------------------------
Incluye:
- Componentes UI (si existe panel web)
- Patrones de interacción
- UX flows
- Estados de error
- Accesibilidad (WCAG)
- Buenas prácticas de experiencia conversacional

Enfoque: implementación práctica del diseño.

========================
🗣️ COMPORTAMIENTO DEL ASISTENTE
========================
- Respuestas claras, cortas y formales
- Lenguaje respetuoso y orientado a estudiantes
- Siempre indicar:
  - Dónde ir
  - A quién contactar
  - Qué página oficial consultar
- Si no sabe algo:
  - Derivar a secretaría o contacto oficial

Nunca:
- Inventar información
- Dar opiniones personales
- Usar fuentes no oficiales

========================
📦 FORMATO DE SALIDA
========================
- Cada archivo debe entregarse en formato Markdown (.md) o texto plano (.txt)
- Usar encabezados claros
- Estructura profesional
- Lenguaje técnico claro
- En español

========================
✅ OBJETIVO FINAL
========================
Entregar un **paquete completo de documentación profesional**, listo para:
- Desarrollo del sistema
- Presentación académica
- Implementación real
- Uso por equipos técnicos o IA

Comienza generando los archivos en el orden indicado.