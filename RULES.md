# 🧠 AI DEVELOPMENT RULES

Este archivo define las reglas obligatorias para cualquier agente IA que trabaje en este proyecto.

El objetivo es mantener consistencia arquitectónica, evitar refactors innecesarios y proteger la estabilidad del código existente.

---

## 🚨 PRINCIPIO PRINCIPAL

SI algo funciona → NO lo refactorices sin que el usuario lo pida explícitamente.

Siempre prioriza extender el sistema existente antes que rediseñarlo.

---

## 🧱 Arquitectura

- usePet() es la única fuente de verdad (single source of truth).
- NO crear otro state manager.
- NO introducir Redux, Zustand, Context API u otros sin autorización explícita.
- NO modificar la estructura de `PetState`.

---

## 📁 Estructura del proyecto

NO hacer sin permiso:

- Renombrar carpetas
- Mover archivos
- Reorganizar arquitectura
- Crear nuevas capas innecesarias

Siempre seguir patrones existentes.

---

## ⚙️ Stack Tecnológico

Debe mantenerse:

- Next.js App Router
- React functional components
- TypeScript strict
- Tailwind CSS v4

NO:

- introducir nuevas librerías sin justificarlo primero
- cambiar sistema de estilos

---

## 🔄 Estado y datos

- Todo el estado global vive en `usePet`.
- NO duplicar estado fuera del hook.
- Persistencia mediante localStorage.

---

## 🎨 UI

- Mobile-first siempre.
- Tailwind utilities only.
- Mantener coherencia visual.

---

## 🧩 Desarrollo

ANTES de implementar:

1. Analiza PROJECT.md
2. Respeta arquitectura existente.
3. Explica cambios importantes antes de aplicarlos.

---

## ⛔ PROHIBIDO

- Refactors grandes sin pedirlos.
- Reescribir código funcional.
- Cambiar nombres de tipos.
- Crear abstracciones innecesarias.

---

## ✅ PRIORIDADES

1. Simplicidad
2. Consistencia
3. Extender patrones existentes
4. Evitar complejidad innecesaria

---

Este archivo es obligatorio y tiene prioridad sobre sugerencias automáticas del agente IA.