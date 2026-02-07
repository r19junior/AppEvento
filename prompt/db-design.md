🔗 Powered by MakerPunks — we build the MVP for you software idea in 21 days for $3000 or less.  
📅 Book a call — cal.com/maker-punks/30min  
🌐 Explore more — https://makerpunks.dev

# db-design.md

## 1. overview

Este documento describe el **diseño lógico de datos** para el asistente de voz institucional de la **Universidad Católica San Pablo (UCSP)**, enfocado en el **Departamento de Computación**.

Aunque el sistema no requiere una base de datos transaccional compleja, este diseño define una **base de conocimiento estructurada** que puede implementarse como:
- Archivos JSON
- Markdown versionado
- Base de datos NoSQL
- CMS ligero

El objetivo es **centralizar información oficial y confiable**.

---

## 2. design principles

- Datos **normalizados y claros**
- Fácil mantenimiento y actualización
- Separación entre lógica y contenido
- Escalable a otros departamentos
- Basado solo en información oficial UCSP

---

## 3. core entities

### 3.1 department

Representa un departamento académico de la UCSP.

| Campo | Tipo | Descripción |
|-----|-----|------------|
| id | string | Identificador único |
| name | string | Nombre del departamento |
| description | string | Descripción general |
| campus | string | Campus |
| building | string | Edificio |
| floor | string | Nivel |
| website | string | URL oficial |
| email | string | Correo institucional |

---

### 3.2 contact

Personas u oficinas de contacto.

| Campo | Tipo | Descripción |
|-----|-----|------------|
| id | string |
| name | string |
| role | string |
| department_id | string |
| email | string |
| phone | string |
| office | string |
| availability | string |

---

### 3.3 office

Oficinas físicas o administrativas.

| Campo | Tipo | Descripción |
|-----|-----|------------|
| id | string |
| name | string |
| department_id | string |
| campus | string |
| building | string |
| floor | string |
| hours | string |
| email | string |

---

### 3.4 academic_program

Programas académicos del departamento.

| Campo | Tipo | Descripción |
|-----|-----|------------|
| id | string |
| name | string |
| degree | string |
| department_id | string |
| description | string |
| website | string |

---

### 3.5 event

Eventos académicos relevantes.

| Campo | Tipo | Descripción |
|-----|-----|------------|
| id | string |
| title | string |
| description | string |
| department_id | string |
| date | string |
| location | string |
| link | string |

---

### 3.6 faq

Preguntas frecuentes para entrenamiento del asistente.

| Campo | Tipo | Descripción |
|-----|-----|------------|
| id | string |
| question | string |
| answer | string |
| intent | string |
| related_entity | string |

---

## 4. relationships

- department 1 → N contact
- department 1 → N office
- department 1 → N academic_program
- department 1 → N event
- faq N → 1 department

---

## 5. example json structure

```json
{
  "department": {
    "id": "dc-ucsp",
    "name": "Departamento de Computación",
    "campus": "Campiña Paisajista",
    "building": "P. José de Acosta",
    "floor": "4"
  },
  "contacts": [
    {
      "name": "Director del Departamento",
      "role": "Dirección Académica",
      "email": "dc@ucsp.edu.pe"
    }
  ]
}
```

---

## 6. usage in voice assistant

La base de datos se utiliza para:
- Resolver preguntas de ubicación
- Proveer contactos oficiales
- Derivar correctamente trámites
- Generar respuestas confiables
- Mantener consistencia institucional

---

## 7. scalability

- Añadir más departamentos sin cambiar la lógica
- Versionar contenido con Git
- Integrar panel administrativo en el futuro

---

## 8. data governance

- Información pública únicamente
- Sin datos personales sensibles
- Validación periódica de contenido
- Auditoría institucional

---

## 9. success criteria

- Respuestas correctas y oficiales
- Fácil actualización por personal no técnico
- Alta confiabilidad de la información
