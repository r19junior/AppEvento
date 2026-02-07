// Knowledge Base - Departamento de Computacion UCSP
// Fuente oficial de informacion institucional

export interface Department {
  id: string
  name: string
  description: string
  campus: string
  building: string
  floor: string
  website: string
  email: string
  phone: string
}

export interface Contact {
  id: string
  name: string
  role: string
  departmentId: string
  email: string
  phone: string
  office: string
  availability: string
}

export interface Office {
  id: string
  name: string
  departmentId: string
  campus: string
  building: string
  floor: string
  room: string
  hours: string
  description: string
}

export interface AcademicProgram {
  id: string
  name: string
  degree: string
  departmentId: string
  description: string
  duration: string
  website: string
}

export interface FAQ {
  id: string
  question: string
  answer: string
  intent: string
  category: string
}

export interface QuickAction {
  id: string
  label: string
  description: string
  icon: string
  query: string
}

export const department: Department = {
  id: "dc-ucsp",
  name: "Departamento de Computacion",
  description: "El Departamento de Computacion de la UCSP forma profesionales en Ciencia de la Computacion, Ciencia de Datos e Inteligencia Artificial, con un enfoque en investigacion e innovacion tecnologica.",
  campus: "Campina Paisajista",
  building: "Pabellon P. Jose de Acosta",
  floor: "4to piso",
  website: "https://ucsp.edu.pe/computacion",
  email: "dc@ucsp.edu.pe",
  phone: "(054) 605630 anexo 550",
}

export const contacts: Contact[] = [
  {
    id: "c-001",
    name: "Dr. Ernesto Cuadros Vargas",
    role: "Director del Departamento de Computacion",
    departmentId: "dc-ucsp",
    email: "ecuadros@ucsp.edu.pe",
    phone: "(054) 605630 anexo 550",
    office: "Oficina 401, 4to piso - Pabellon P. Jose de Acosta",
    availability: "Lunes a Viernes, 9:00 - 17:00",
  },
  {
    id: "c-002",
    name: "Secretaria del Departamento",
    role: "Secretaria Academica",
    departmentId: "dc-ucsp",
    email: "dc@ucsp.edu.pe",
    phone: "(054) 605630 anexo 551",
    office: "Oficina 402, 4to piso - Pabellon P. Jose de Acosta",
    availability: "Lunes a Viernes, 8:00 - 16:00",
  },
  {
    id: "c-003",
    name: "Coordinacion de Practicas Pre-Profesionales",
    role: "Coordinador de Practicas",
    departmentId: "dc-ucsp",
    email: "practicas.dc@ucsp.edu.pe",
    phone: "(054) 605630 anexo 552",
    office: "Oficina 403, 4to piso - Pabellon P. Jose de Acosta",
    availability: "Lunes a Viernes, 9:00 - 13:00",
  },
  {
    id: "c-004",
    name: "Mesa de Partes",
    role: "Atencion al Estudiante",
    departmentId: "dc-ucsp",
    email: "mesadepartes@ucsp.edu.pe",
    phone: "(054) 605630 anexo 100",
    office: "Primer piso - Edificio Principal",
    availability: "Lunes a Viernes, 8:00 - 16:00",
  },
  {
    id: "c-005",
    name: "Bienestar Universitario",
    role: "Servicio de Apoyo Estudiantil",
    departmentId: "dc-ucsp",
    email: "bienestar@ucsp.edu.pe",
    phone: "(054) 605630 anexo 200",
    office: "2do piso - Edificio Principal",
    availability: "Lunes a Viernes, 8:00 - 17:00",
  },
]

export const offices: Office[] = [
  {
    id: "o-001",
    name: "Direccion del Departamento de Computacion",
    departmentId: "dc-ucsp",
    campus: "Campina Paisajista",
    building: "Pabellon P. Jose de Acosta",
    floor: "4to piso",
    room: "401",
    hours: "Lunes a Viernes, 9:00 - 17:00",
    description: "Oficina del Director del Departamento. Atencion a docentes y estudiantes para asuntos academicos y administrativos.",
  },
  {
    id: "o-002",
    name: "Secretaria Academica - Computacion",
    departmentId: "dc-ucsp",
    campus: "Campina Paisajista",
    building: "Pabellon P. Jose de Acosta",
    floor: "4to piso",
    room: "402",
    hours: "Lunes a Viernes, 8:00 - 16:00",
    description: "Tramites academicos, constancias, matricula y consultas generales del departamento.",
  },
  {
    id: "o-003",
    name: "Laboratorio de Computo 1",
    departmentId: "dc-ucsp",
    campus: "Campina Paisajista",
    building: "Pabellon P. Jose de Acosta",
    floor: "3er piso",
    room: "301",
    hours: "Lunes a Sabado, 7:00 - 21:00",
    description: "Laboratorio de computo general para clases practicas y trabajo libre.",
  },
  {
    id: "o-004",
    name: "Laboratorio de Investigacion",
    departmentId: "dc-ucsp",
    campus: "Campina Paisajista",
    building: "Pabellon P. Jose de Acosta",
    floor: "4to piso",
    room: "404",
    hours: "Lunes a Viernes, 8:00 - 18:00",
    description: "Laboratorio para proyectos de investigacion de docentes y tesistas.",
  },
  {
    id: "o-005",
    name: "Biblioteca Central",
    departmentId: "dc-ucsp",
    campus: "Campina Paisajista",
    building: "Edificio de Biblioteca",
    floor: "1er - 3er piso",
    room: "-",
    hours: "Lunes a Sabado, 7:00 - 21:00",
    description: "Biblioteca central de la universidad con seccion especializada en computacion.",
  },
]

export const academicPrograms: AcademicProgram[] = [
  {
    id: "p-001",
    name: "Ciencia de la Computacion",
    degree: "Bachiller / Titulo Profesional",
    departmentId: "dc-ucsp",
    description: "Programa enfocado en fundamentos teoricos y aplicados de la computacion, algoritmos, inteligencia artificial y desarrollo de software.",
    duration: "5 anos (10 ciclos)",
    website: "https://ucsp.edu.pe/ciencia-computacion",
  },
  {
    id: "p-002",
    name: "Ciencia de Datos",
    degree: "Bachiller / Titulo Profesional",
    departmentId: "dc-ucsp",
    description: "Programa que combina estadistica, aprendizaje automatico y analisis de datos para extraer conocimiento de grandes volumenes de informacion.",
    duration: "5 anos (10 ciclos)",
    website: "https://ucsp.edu.pe/ciencia-datos",
  },
  {
    id: "p-003",
    name: "Inteligencia Artificial",
    degree: "Bachiller / Titulo Profesional",
    departmentId: "dc-ucsp",
    description: "Programa centrado en el diseno e implementacion de sistemas inteligentes, redes neuronales, procesamiento de lenguaje natural y vision por computadora.",
    duration: "5 anos (10 ciclos)",
    website: "https://ucsp.edu.pe/inteligencia-artificial",
  },
]

export const faqs: FAQ[] = [
  {
    id: "faq-001",
    question: "Donde esta la secretaria del Departamento de Computacion?",
    answer: "La Secretaria del Departamento de Computacion esta ubicada en el 4to piso del Pabellon P. Jose de Acosta, oficina 402. El horario de atencion es de lunes a viernes de 8:00 a 16:00.",
    intent: "ubicacion",
    category: "oficinas",
  },
  {
    id: "faq-002",
    question: "Cual es el correo del director del departamento?",
    answer: "El correo del Director del Departamento de Computacion, Dr. Ernesto Cuadros Vargas, es ecuadros@ucsp.edu.pe. Su oficina esta en el 4to piso, oficina 401.",
    intent: "contacto",
    category: "contactos",
  },
  {
    id: "faq-003",
    question: "Que carreras ofrece el Departamento de Computacion?",
    answer: "El Departamento de Computacion ofrece tres programas profesionales: Ciencia de la Computacion, Ciencia de Datos e Inteligencia Artificial. Todos tienen una duracion de 5 anos (10 ciclos academicos).",
    intent: "academica",
    category: "programas",
  },
  {
    id: "faq-004",
    question: "Donde estan los laboratorios de computo?",
    answer: "El Laboratorio de Computo 1 esta en el 3er piso del Pabellon P. Jose de Acosta, aula 301. Esta disponible de lunes a sabado de 7:00 a 21:00. El Laboratorio de Investigacion esta en el 4to piso, oficina 404.",
    intent: "ubicacion",
    category: "laboratorios",
  },
  {
    id: "faq-005",
    question: "Como hago para solicitar una constancia de estudios?",
    answer: "Para solicitar una constancia de estudios debes acudir a la Secretaria Academica del Departamento de Computacion en el 4to piso, oficina 402. Tambien puedes enviar un correo a dc@ucsp.edu.pe solicitando informacion sobre el tramite.",
    intent: "administrativa",
    category: "tramites",
  },
  {
    id: "faq-006",
    question: "Donde puedo hacer practicas pre-profesionales?",
    answer: "Para informacion sobre practicas pre-profesionales, contacta a la Coordinacion de Practicas del Departamento de Computacion. Su oficina esta en el 4to piso, oficina 403, y el correo es practicas.dc@ucsp.edu.pe. Atienden de lunes a viernes de 9:00 a 13:00.",
    intent: "academica",
    category: "practicas",
  },
  {
    id: "faq-007",
    question: "Donde esta la biblioteca?",
    answer: "La Biblioteca Central de la UCSP esta en el Edificio de Biblioteca, del 1er al 3er piso. Cuenta con una seccion especializada en computacion. El horario es de lunes a sabado de 7:00 a 21:00.",
    intent: "ubicacion",
    category: "servicios",
  },
  {
    id: "faq-008",
    question: "A quien debo contactar para asuntos de bienestar estudiantil?",
    answer: "Para asuntos de bienestar estudiantil, debes acudir a la oficina de Bienestar Universitario en el 2do piso del Edificio Principal. El correo es bienestar@ucsp.edu.pe y atienden de lunes a viernes de 8:00 a 17:00.",
    intent: "administrativa",
    category: "servicios",
  },
]

export const quickActions: QuickAction[] = [
  {
    id: "qa-001",
    label: "Ubicar oficina",
    description: "Encuentra cualquier oficina del departamento",
    icon: "map-pin",
    query: "Donde esta la secretaria del Departamento de Computacion?",
  },
  {
    id: "qa-002",
    label: "Contactos",
    description: "Correos y telefonos oficiales",
    icon: "mail",
    query: "Cuales son los contactos del Departamento de Computacion?",
  },
  {
    id: "qa-003",
    label: "Carreras",
    description: "Programas academicos disponibles",
    icon: "graduation-cap",
    query: "Que carreras ofrece el Departamento de Computacion?",
  },
  {
    id: "qa-004",
    label: "Laboratorios",
    description: "Ubicacion y horarios de labs",
    icon: "monitor",
    query: "Donde estan los laboratorios de computo?",
  },
  {
    id: "qa-005",
    label: "Tramites",
    description: "Informacion sobre procedimientos",
    icon: "file-text",
    query: "Como hago para solicitar una constancia de estudios?",
  },
  {
    id: "qa-006",
    label: "Biblioteca",
    description: "Horarios y ubicacion",
    icon: "book-open",
    query: "Donde esta la biblioteca?",
  },
]

// Helper to search knowledge base
export function searchKnowledgeBase(query: string): string {
  const lowerQuery = query.toLowerCase()

  // Check FAQs first for direct matches
  for (const faq of faqs) {
    const keywords = faq.question.toLowerCase().split(" ")
    const matchCount = keywords.filter(k => k.length > 3 && lowerQuery.includes(k)).length
    if (matchCount >= 2) {
      return faq.answer
    }
  }

  // Check for location-related queries
  if (lowerQuery.includes("donde") || lowerQuery.includes("ubicacion") || lowerQuery.includes("ubicar")) {
    for (const office of offices) {
      const nameWords = office.name.toLowerCase().split(" ")
      if (nameWords.some(w => w.length > 3 && lowerQuery.includes(w))) {
        return `${office.name} esta en el ${office.floor} del ${office.building}, ${office.room !== "-" ? `oficina/aula ${office.room}` : ""}. ${office.description} Horario: ${office.hours}.`
      }
    }
  }

  // Check for contact queries
  if (lowerQuery.includes("correo") || lowerQuery.includes("contacto") || lowerQuery.includes("email") || lowerQuery.includes("telefono")) {
    for (const contact of contacts) {
      const nameWords = contact.name.toLowerCase().split(" ")
      if (nameWords.some(w => w.length > 3 && lowerQuery.includes(w))) {
        return `${contact.name} (${contact.role}): Email: ${contact.email}, Telefono: ${contact.phone}. Oficina: ${contact.office}. Horario: ${contact.availability}.`
      }
    }

    // General contacts
    return contacts.map(c => `- ${c.name} (${c.role}): ${c.email}`).join("\n")
  }

  // Check for academic program queries
  if (lowerQuery.includes("carrera") || lowerQuery.includes("programa") || lowerQuery.includes("estudiar")) {
    return academicPrograms.map(p => `- ${p.name}: ${p.description} Duracion: ${p.duration}.`).join("\n")
  }

  return ""
}
