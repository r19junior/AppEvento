🔗 Powered by MakerPunks — we build the MVP for you software idea in 21 days for $3000 or less.  
📅 Book a call — cal.com/maker-punks/30min  
🌐 Explore more — https://makerpunks.dev

# style-design.md

## 1. purpose

Este documento define el **sistema de diseño visual y de estilo** para el **asistente de voz institucional de la Universidad Católica San Pablo (UCSP)**, asegurando coherencia, accesibilidad y alineación con una identidad académica formal.

Aplica tanto a:
- Interfaces web complementarias
- Paneles administrativos
- Experiencia conversacional (voz)

---

## 2. design principles

- **Institucional y profesional**
- **Claro y accesible**
- **Minimalista**
- **Confianza y orientación**
- **Consistencia visual y de tono**

---

## 3. visual identity

### 3.1 brand alignment
- Inspirado en la identidad visual institucional UCSP
- Evitar estilos lúdicos o informales
- Priorizar claridad sobre ornamentación

### 3.2 tone and personality
- Formal, respetuoso y cercano
- Orientado a estudiantes universitarios
- Neutral y objetivo
- Sin juicios de valor

---

## 4. color palette

### Primary
- Azul institucional: `#1E3A8A`
- Blanco: `#FFFFFF`

### Secondary
- Gris oscuro (texto): `#374151`
- Gris claro (fondos): `#F3F4F6`

### Semantic
- Éxito: `#10B981`
- Advertencia: `#F59E0B`
- Error: `#EF4444`
- Información: `#3B82F6`

Requisitos:
- Contraste AA (WCAG 2.1)
- No depender solo del color para transmitir información

---

## 5. typography

### Font family
- Principal: **Inter**
- Fallback: system-ui, sans-serif

### Hierarchy
- Títulos: Semibold / Bold
- Subtítulos: Medium
- Texto base: Regular
- Labels: Medium

### Accessibility
- Tamaño mínimo: 14px
- Line-height: 1.5
- Evitar bloques largos de texto

---

## 6. UI components

### Buttons
- Bordes suaves (rounded-md)
- Estados: default, hover, focus, disabled
- CTA claros (ej. “Escuchar respuesta”, “Ver contacto”)

### Cards
- Usadas para información de contacto u oficinas
- Fondo blanco
- Sombra suave
- Padding consistente

### Icons
- Estilo outline
- Tamaño consistente
- Uso funcional (no decorativo)

---

## 7. voice experience style

### Language rules
- Frases cortas
- Estructura clara
- Una idea principal por respuesta

### Voice tone
- Calmado y claro
- Velocidad moderada
- Pronunciación neutra (español LATAM)

### Response pattern
- Respuesta principal
- Derivación clara
- Pregunta de seguimiento opcional

Ejemplo:
“Para apoyo académico debes dirigirte al Departamento de Computación, en el cuarto nivel del edificio José de Acosta. ¿Deseas el correo de contacto?”

---

## 8. accessibility guidelines

- Compatible con lectores de pantalla
- Navegación por teclado
- Contraste adecuado
- Alternativa texto ↔ voz
- Lenguaje simple

---

## 9. responsive behavior

- Mobile-first
- Interfaces simples
- Botones grandes
- Evitar sobrecarga visual

---

## 10. do & don’t

### Do
- Mantener lenguaje institucional
- Priorizar claridad
- Usar información oficial

### Don’t
- Usar colores chillones
- Usar lenguaje informal
- Sobrecargar la interfaz

---

## 11. success criteria

- Interfaz clara y confiable
- Experiencia coherente con la UCSP
- Fácil comprensión por estudiantes
- Accesibilidad garantizada
