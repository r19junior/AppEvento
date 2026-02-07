# 📋 MVP Plan: Sistema de Presupuestos & Landing Page

## 🎯 Objetivo
Desarrollar una Landing Page de alto impacto para una empresa de **estructuras metálicas**, centrada en un **cotizador inteligente** de puertas y estructuras.

---

## 🏗️ Fase 1: UI/UX (Astro + Tailwind) - [En Progreso]
- [x] Layout principal con Navbar y Footer.
- [x] Hero section con branding de la empresa.
- [ ] Sección de servicios (Galeria de estructuras metálicas).
- [ ] Formulario de contacto optimizado.

## ⚙️ Fase 2: El Cotizador Inteligente (Core Logic)
- [ ] **Módulo de Cálculo:** Desarrollar la lógica para calcular presupuestos según dimensiones (alto x ancho) y tipo de material.
- [ ] **Generador de PDF:** Crear un resumen del presupuesto que el usuario pueda descargar.
- [ ] **Validación de Datos:** Asegurar que las medidas ingresadas sean técnicamente viables para fabricación.

## 💾 Fase 3: Integraciones y Backend
- [ ] **Persistencia:** Guardar las cotizaciones en una base de datos (PostgreSQL/Supabase).
- [ ] **Notificaciones:** Envío automático de correo al administrador cuando se genera un presupuesto alto.
- [ ] **Dashboard:** Panel simple para ver los presupuestos generados por los clientes.

---

## 🛠️ Especificaciones Técnicas
- **Framework:** Astro 5.0
- **Estilos:** Tailwind CSS
- **Componentes:** React/Preact (solo para el cotizador interactivo)
- **Despliegue:** Vercel o Netlify