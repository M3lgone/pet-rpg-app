# PROJECT.md

# 🐾 PET CARE APP - DOCUMENTACIÓN COMPLETA

> Habit tracker gamificado para el cuidado de mascotas reales  
> **Versión:** 1.0.0  
> **Fecha:** Febrero 2026  
> **Estado:** MVP Funcional

---

## 📋 ÍNDICE

1. [Overview](#-overview)
2. [Tech Stack](#️-tech-stack)
3. [Project Structure](#-project-structure)
4. [Features Implementadas](#-features-implementadas)
5. [Data Models](#️-data-models)
6. [Architectural Decisions](#-architectural-decisions)
7. [Current State](#-current-state)
8. [Roadmap](#️-roadmap)
9. [Instructions for AI Developers](#-instructions-for-ai-developers)
10. [Quick Reference](#-quick-reference)

---

## 🧠 Overview

### ¿Qué es Pet Care App?

Pet Care App es una **aplicación web móvil-first** de tracking de hábitos gamificada, inspirada en Habitica, pero específicamente diseñada para el **cuidado de mascotas reales**.

A diferencia de Habitica (que es un habit tracker genérico), esta app se centra exclusivamente en ayudar a los dueños de mascotas a mantener rutinas de cuidado consistentes para sus animales.

El usuario registra su mascota real (perro, gato, conejo, hámster o pájaro), recibe hábitos de cuidado predefinidos según el tipo de animal, y gana recompensas virtuales (XP, niveles, evoluciones visuales) al completar las tareas de cuidado.

### Objetivo Principal

Ayudar a los dueños de mascotas a:
- Recordar y trackear las tareas de cuidado de sus mascotas (paseos, alimentación, baños, veterinario, etc.)
- Mantener consistencia mediante gamificación (XP, niveles, rachas)
- Visualizar el progreso del cuidado de su mascota

### Problema que Resuelve

Muchos dueños de mascotas olvidan o no mantienen consistencia en:
- Paseos regulares
- Horarios de alimentación
- Cuidado de higiene (baños, cepillado, corte de uñas)
- Visitas al veterinario
- Medicación

La gamificación convierte estas tareas en un "juego" donde el usuario gana XP, sube de nivel, y ve evolucionar a su mascota virtual mientras cuida a su mascota real.

### Concepto Central

**"Tu mascota real prospera, tu mascota virtual evoluciona"**

- El usuario registra su mascota real (perro, gato, conejo, hámster, pájaro)
- Opcionalmente sube una foto de su mascota
- Recibe hábitos predefinidos según el tipo de mascota
- Al completar hábitos, gana XP y su avatar de mascota evoluciona
- Las rachas mantienen la motivación

### Usuario Objetivo

- Dueños de mascotas que olvidan rutinas de cuidado
- Personas que disfrutan de gamificación (fans de Habitica, Duolingo)
- Usuarios móviles (diseño mobile-first)
- Cualquier persona con perro, gato, conejo, hámster o pájaro

---

## ⚙️ Tech Stack

### Stack Tecnológico Completo

| Capa | Tecnología | Versión | Uso |
|------|------------|---------|-----|
| **Framework** | Next.js (App Router) | 15+ | Framework React con routing basado en archivos |
| **UI Library** | React | 18+ | Componentes funcionales con hooks |
| **Lenguaje** | TypeScript | 5.x | Tipado estricto en todo el proyecto |
| **Estilos** | Tailwind CSS | 4.x | Estilos utility-first |
| **Estado** | React Hooks | - | useState, useEffect, useCallback |
| **Persistencia** | localStorage | - | Almacenamiento cliente-side |
| **Runtime** | Node.js | 18+ | Entorno de ejecución |

### Frontend - Detalles

- **Next.js 15+ con App Router**: Estructura de carpetas `app/` para routing basado en archivos
- **React 18+**: Componentes funcionales con hooks exclusivamente
- **TypeScript**: Tipado estricto en todo el proyecto, no se usa `any`
- **Tailwind CSS v4**: Estilos utility-first (IMPORTANTE: usa sintaxis v4, no v3)

### Backend

| Tecnología | Descripción |
|------------|-------------|
| **localStorage** | Persistencia de datos cliente-side |
| **No hay servidor** | App 100% cliente, sin API backend |
| **Sin base de datos externa** | Todo se guarda localmente |

### APIs Externas

**Ninguna actualmente.** La app funciona completamente offline.

### ⚠️ Configuración Crítica: Tailwind CSS v4

El proyecto usa **Tailwind v4**, que tiene sintaxis diferente a v3.

**Archivo `postcss.config.mjs`:**
```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

**Archivo `app/globals.css`:**
```css
@import "tailwindcss";

/* ❌ NO usar (eso es v3):
@tailwind base;
@tailwind components;
@tailwind utilities;
*/
```

**Diferencias de clases en v4:**
| Tailwind v3 | Tailwind v4 | Estado |
|-------------|-------------|--------|
| `bg-gradient-to-r` | `bg-linear-to-r` | Ambas funcionan, v4 muestra warning |
| `bg-gradient-to-b` | `bg-linear-to-b` | Ambas funcionan, v4 muestra warning |
| `bg-gradient-to-br` | `bg-linear-to-br` | Ambas funcionan, v4 muestra warning |

---

## 📁 Project Structure

### Árbol de Carpetas Completo

```
pet-rpg-app/
│
├── app/                              # Next.js App Router
│   ├── globals.css                   # Estilos globales + animaciones CSS
│   ├── layout.tsx                    # Layout raíz (importa globals.css)
│   ├── page.tsx                      # Página HÁBITOS (ruta: /)
│   │
│   ├── dailies/
│   │   └── page.tsx                  # Página DAILIES (ruta: /dailies)
│   │
│   ├── tasks/
│   │   └── page.tsx                  # Página TAREAS (ruta: /tasks)
│   │
│   ├── profile/
│   │   └── page.tsx                  # Página PERFIL (ruta: /profile)
│   │
│   ├── habits/
│   │   └── new/
│   │       └── page.tsx              # Crear hábito (ruta: /habits/new)
│   │
│   └── onboarding/
│       └── page.tsx                  # Onboarding (ruta: /onboarding)
│
├── components/                       # Componentes React reutilizables
│   ├── TopHeader.tsx                 # Header con avatar, barras HP/XP, monedas
│   ├── BottomNav.tsx                 # Navegación inferior (4 tabs + botón +)
│   ├── SideMenu.tsx                  # Menú lateral hamburguesa
│   ├── HabitCard.tsx                 # Tarjeta de hábito individual
│   ├── PetAvatar.tsx                 # Avatares SVG animados (5 mascotas)
│   ├── PetHeader.tsx                 # [LEGACY - no se usa actualmente]
│   ├── ActionButton.tsx              # [LEGACY - no se usa actualmente]
│   ├── XPBar.tsx                     # [LEGACY - no se usa actualmente]
│   └── StreakBadge.tsx               # [LEGACY - no se usa actualmente]
│
├── hooks/
│   └── usePet.ts                     # Hook principal de estado global
│
├── lib/
│   ├── types.ts                      # Tipos TypeScript (interfaces)
│   ├── constants.ts                  # Constantes y datos predefinidos
│   └── utils.ts                      # Funciones utilitarias
│
├── public/                           # Assets estáticos
├── node_modules/                     # Dependencias
├── package.json                      # Configuración npm
├── package-lock.json                 # Lock de dependencias
├── tsconfig.json                     # Configuración TypeScript
├── next.config.ts                    # Configuración Next.js
├── postcss.config.mjs                # Configuración PostCSS para Tailwind v4
├── eslint.config.mjs                 # Configuración ESLint
└── README.md                         # Readme del proyecto
```

### Componentes Principales

#### `TopHeader.tsx`
Header superior sticky que muestra:
- Botón de menú hamburguesa (☰) para abrir SideMenu
- Avatar de la mascota (foto subida por usuario o SVG generado)
- Barra de vida (❤️) - calculada basada en rachas
- Barra de experiencia (⭐) - progreso hacia siguiente nivel
- Contador de monedas (🪙) - XP dividido por 10
- Badge de nivel sobre el avatar
- Nombre de la mascota y estado de ánimo actual

**Props:**
```typescript
interface TopHeaderProps {
  pet: PetState;
  onMenuClick: () => void;
  isAnimating?: boolean;
}
```

#### `BottomNav.tsx`
Navegación inferior fija con:
- 4 tabs: 🔄 Hábitos (/), 📅 Dailies (/dailies), ✅ Tareas (/tasks), 👤 Perfil (/profile)
- Botón flotante central (+) rotado 45° que lleva a `/habits/new`
- Indicador visual de tab activo (color violet)
- Se oculta automáticamente en `/onboarding`

#### `SideMenu.tsx`
Menú lateral deslizable:
- Se abre/cierra con animación slide desde la izquierda
- Overlay oscuro que cierra el menú al hacer click
- Header con foto/avatar de mascota, nombre y nivel
- Secciones: MASCOTA (Estadísticas, Logros), CONFIGURACIÓN (Ajustes)
- Se cierra con tecla ESC

**Props:**
```typescript
interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pet: PetState | null;
}
```

#### `HabitCard.tsx`
Tarjeta de cada hábito mostrando:
- Emoji y nombre del hábito
- Indicador de racha (🔥 X)
- Texto de progreso (ej: "2/3 hoy")
- Badge de dificultad con color (Verde/Amarillo/Rojo)
- Botón de completar con XP a ganar

**Props:**
```typescript
interface HabitCardProps {
  habit: Habit;
  logs: HabitLog[];
  streak: HabitStreak | null;
  onComplete: () => void;
}
```

#### `PetAvatar.tsx`
Avatares SVG para las 5 mascotas (~800 líneas):

| Tipo | Características |
|------|-----------------|
| **Perro** | Orejas caídas, cola que menea, lengua cuando feliz |
| **Gato** | Orejas puntiagudas, ojos de gato, cola elegante, bigotes |
| **Conejo** | Orejas muy largas, mejillas esponjosas, nariz que tiembla |
| **Hámster** | Mejillas ENORMES, orejas redondas, dientes frontales |
| **Pájaro** | Cresta colorida, alas, pico, cola con plumas |

**3 Estados de Ánimo:** `happy`, `neutral`, `tired`

**Evolución por Nivel:**
- Nivel 1-9: Aspecto base
- Nivel 10-24: Accesorios (collar, lazo, etc.)
- Nivel 25+: Aspecto épico (corona, aura mágica)

### Archivos Clave

#### `hooks/usePet.ts`
Hook principal que maneja TODO el estado:

```typescript
const {
  pet,              // PetState | null
  isLoading,        // boolean
  hasPet,           // boolean
  lastCompletion,   // HabitCompletionResult | null
  createPet,        // (name, type, photo) => void
  completeHabit,    // (habitId) => HabitCompletionResult | null
  addCustomHabit,   // (habit) => void
  removeHabit,      // (habitId) => void
  updatePhoto,      // (photo) => void
  resetPet,         // () => void
  getHabitStreak,   // (habitId) => HabitStreak | null
} = usePet();
```

#### `lib/types.ts`
Todos los tipos TypeScript:
- `PetType`, `PetMood`, `Difficulty`, `Frequency`
- `Habit`, `HabitLog`, `HabitStreak`, `PetState`
- `HabitCompletionResult`

#### `lib/constants.ts`
- `PET_TYPES`: Info de cada mascota
- `DEFAULT_HABITS`: Hábitos predefinidos por tipo
- `XP_BY_DIFFICULTY`: XP por dificultad

#### `lib/utils.ts`
Funciones helper: `calculateLevel`, `calculateXpProgress`, `canCompleteHabit`, etc.

---

## 🧩 Features Implementadas

### ✅ Onboarding Completo
**Ruta:** `/onboarding`

Flujo de 3 pasos:
1. Selección de tipo de mascota (5 opciones)
2. Subida de foto opcional (Base64)
3. Asignación de nombre (máx 20 caracteres)

### ✅ Sistema de Hábitos

**Hábitos Predefinidos por Mascota:**

| Perro | Gato | Conejo | Hámster | Pájaro |
|-------|------|--------|---------|--------|
| 🦮 Paseo 3x/día | 🧹 Arenero 1x/día | 🧹 Jaula 2x/sem | 🧹 Jaula 1x/sem | 🧹 Jaula 2x/sem |
| 🍖 Alimentar 2x/día | 🐟 Alimentar 2x/día | 🥕 Alimentar 2x/día | 🌻 Alimentar 1x/día | 🌾 Alimentar 2x/día |
| 🛁 Bañar 1x/sem | 🪮 Cepillar 2x/sem | 🪮 Cepillar 2x/sem | 💧 Agua 1x/día | 💧 Agua 1x/día |
| 🪮 Cepillar 2x/sem | 🪶 Jugar 1x/día | 🐇 Jugar 1x/día | 🎡 Jugar 1x/día | 🕊️ Volar 1x/día |
| 🎾 Jugar 1x/día | ✂️ Uñas 1x/mes | ✂️ Uñas 1x/mes | 🏥 Vet ocasional | 🏥 Vet ocasional |
| 🏥 Vet ocasional | 🏥 Vet ocasional | 🏥 Vet ocasional | | |

**Sistema de XP:**
- 🟢 Fácil: 10 XP
- 🟡 Medio: 25 XP
- 🔴 Difícil: 50 XP

**Frecuencias:** daily, weekly, monthly, occasional

### ✅ Sistema de XP y Niveles

```typescript
const XP_PER_LEVEL = 100;
const level = Math.floor(xp / 100) + 1;
```

- Modal de celebración al subir de nivel
- Barras visuales de progreso

### ✅ Sistema de Rachas

Por cada hábito:
- `currentStreak`: Días consecutivos actuales
- `longestStreak`: Mejor racha histórica
- Badge 🔥 en tarjetas

### ✅ Sistema de Monedas

```typescript
const coins = Math.floor(xp / 10);
```

Visible en header. **Pendiente:** tienda.

### ✅ Avatares con Evolución

- 3 estados visuales (happy/neutral/tired)
- Animaciones CSS por estado
- Evolución visual en niveles 10 y 25

### ✅ Navegación Completa

- Bottom nav: 4 tabs + botón flotante
- Menú lateral hamburguesa
- Todas las rutas funcionales

### ✅ Crear Hábito Personalizado

Ruta: `/habits/new`
- Nombre, emoji, dificultad, frecuencia
- Vista previa en tiempo real

### ✅ Página de Perfil

- Stats: XP, mejor racha, completados
- Info de mascota
- Rachas activas
- Botón reset

---

## 🗄️ Data Models

### Tipos Base

```typescript
type PetType = "dog" | "cat" | "rabbit" | "hamster" | "bird";
type PetMood = "happy" | "neutral" | "tired";
type Difficulty = "easy" | "medium" | "hard";

type Frequency = 
  | { type: "daily"; timesPerDay: number }
  | { type: "weekly"; timesPerWeek: number }
  | { type: "monthly"; timesPerMonth: number }
  | { type: "occasional" };
```

### Esquemas Principales

```typescript
interface Habit {
  id: string;
  name: string;
  emoji: string;
  difficulty: Difficulty;
  frequency: Frequency;
  isCustom: boolean;
}

interface HabitLog {
  habitId: string;
  completedAt: string;  // ISO timestamp
}

interface HabitStreak {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
}

interface PetState {
  name: string;
  type: PetType;
  photo: string | null;  // Base64
  xp: number;
  level: number;
  mood: PetMood;
  habits: Habit[];
  habitLogs: HabitLog[];
  habitStreaks: HabitStreak[];
  createdAt: string;
}

interface HabitCompletionResult {
  xpGained: number;
  newLevel: boolean;
  streakIncreased: boolean;
  currentStreak: number;
}
```

### Persistencia

**Clave localStorage:** `"pet-care-app-state"`

**Formato:** JSON stringificado de `PetState`

---
## 🔄 State Flow

### Single Source of Truth

- `usePet()` actúa como única fuente de estado global.
- Todo el estado vive dentro del hook.
- El estado se sincroniza automáticamente con localStorage.

### Flujo de datos

UI Action  
→ usePet() action  
→ State update  
→ localStorage sync  
→ React re-render

### Inicialización

1. La app carga
2. usePet lee localStorage
3. Si existe estado → se hidrata
4. Si no → onboarding

### Reglas importantes

- NO duplicar estado fuera de usePet.
- NO crear otro state manager.
- NO usar Context API sin migración explícita.
- NO introducir Redux/Zustand sin planificación.

## 🧱 Architectural Decisions

## 🧩 Known Patterns

- Las Pages contienen lógica y estado.
- Los Components son presentacionales.
- No existe Context API actualmente.
- No server actions.
- No API layer (app client-only).
- No SSR obligatorio (app client-heavy).
- usePet es la única capa de negocio.

### 1. Custom Hook para Estado (sin Redux)
- `usePet()` centraliza todo el estado
- Simple, sin dependencias extra
- Trade-off: Si crece mucho, migrar a Zustand

### 2. localStorage como Persistencia
- MVP rápido, funciona offline
- Trade-off: Datos se pierden al limpiar navegador

### 3. SVG Inline para Avatares
- Permite animaciones CSS directas
- Cambios dinámicos según props
- Trade-off: Archivo grande (~800 líneas)

### 4. Tailwind CSS v4
- Sintaxis nueva: `@import "tailwindcss"`
- Trade-off: Ejemplos online son mayormente v3

### 5. Mobile-First Design
- `max-w-md mx-auto` en contenedores
- Bottom navigation
- Trade-off: Espacio vacío en desktop

### 6. Páginas vs Componentes
- Páginas: estado y lógica
- Componentes: presentacionales

---

## 🚧 Current State

### ✅ Terminado
- Onboarding, 5 mascotas, avatares animados
- Sistema de hábitos, XP, niveles, rachas
- Navegación completa, crear hábitos
- Persistencia localStorage

### 🔧 Parcial
- Página Dailies (80%) - falta diferenciación
- Página Tareas (70%) - falta completar/eliminar
- Sistema Salud (60%) - falta lógica HP
- Eliminar hábitos (50%) - falta UI

### ❌ Pendiente
- Editar hábitos, recompensas/tienda, logros
- Notificaciones, múltiples mascotas, modo oscuro
- Backend/auth/sync, PWA

### ⚠️ Problemas Conocidos
1. Warnings Tailwind v4 (solo visual en IDE)
2. Solapamiento Hábitos/Dailies
3. Fotos grandes llenan localStorage
4. Sin validación de datos al cargar

---

## 🗺️ Roadmap

### Fase 1: MVP 🔴
1. Diferenciar Hábitos vs Dailies
2. Sistema de Salud real
3. Completar/Eliminar Tareas
4. UI eliminar hábitos

### Fase 2: Engagement 🟡
5. Sistema de Recompensas
6. Logros/Achievements
7. Editar hábitos
8. Historial de actividad

### Fase 3: Retención 🟢
9. Notificaciones push
10. Múltiples mascotas
11. Modo oscuro
12. Exportar/Importar datos

### Fase 4: Escala 🔵
13. Backend + Auth
14. PWA completa
15. Social features

---

## 🤖 Instructions for AI Developers

### 🔐 Critical Rule

Never refactor working architecture unless explicitly requested.

Always extend existing patterns before introducing new ones.

Do NOT:

- Rename folders
- Move files
- Change state shape
- Introduce new state managers
- Add backend logic

Without explicit migration plan.

### Setup

```bash
cd pet-rpg-app
npm install
npm run dev
# http://localhost:3000
```

### Reset para Probar

```javascript
// Console del navegador (F12):
localStorage.clear()
// Recargar página
```

### Archivos a Modificar

| Si quieres... | Modifica... |
|---------------|-------------|
| Lógica de negocio | `hooks/usePet.ts` |
| Nuevos tipos | `lib/types.ts` |
| Hábitos predefinidos | `lib/constants.ts` |
| Cálculos | `lib/utils.ts` |
| UI componentes | `components/*.tsx` |
| Nuevas páginas | `app/[ruta]/page.tsx` |
| Animaciones | `app/globals.css` |

### ⛔ NO Cambiar Sin Migración

1. Estructura de `PetState`
2. Clave localStorage `"pet-care-app-state"`
3. Sintaxis Tailwind (mantener v4)
4. Nombres de tipos exportados

### ✅ Estilo de Código

- **TypeScript:** Tipar todo, no `any`
- **React:** Componentes funcionales, hooks
- **Imports:** React → Next → Hooks → Componentes → Tipos
- **Tailwind:** Solo clases utility, no CSS modules

### Consistencia Visual

- **Primary:** violet-500/600, purple-500/600
- **Cards:** rounded-2xl shadow-sm
- **Spacing:** p-4, gap-3, mb-4

### Checklist antes de PR

- [ ] Funciona en móvil (375px)
- [ ] Datos persisten (recargar)
- [ ] Sin errores en Console
- [ ] Navegación funciona
- [ ] No hay regresiones

---

## 📎 Quick Reference

### Constantes

```typescript
const STORAGE_KEY = "pet-care-app-state";
const XP_PER_LEVEL = 100;
const XP_BY_DIFFICULTY = { easy: 10, medium: 25, hard: 50 };
```

### Fórmulas

```typescript
const level = Math.floor(xp / 100) + 1;
const progress = xp % 100;
const coins = Math.floor(xp / 10);
```

### Estructura de Página

```tsx
"use client";
import { usePet } from "@/hooks/usePet";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";
import { SideMenu } from "@/components/SideMenu";

export default function Page() {
  const { pet, isLoading, hasPet } = usePet();
  const [menuOpen, setMenuOpen] = useState(false);

  // Redirect si no hay mascota
  // Loading state
  // Return JSX con TopHeader, SideMenu, main, BottomNav
}
```

---

**Documento creado:** Febrero 2026  
**Versión:** 1.0.0  
**Estado:** MVP Funcional

*Este documento contiene toda la información necesaria para entender y continuar el desarrollo sin conocer el historial de chat.*