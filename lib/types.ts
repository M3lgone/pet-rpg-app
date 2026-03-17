// === TIPOS DE LA APP ===

// Tipos de mascota disponibles
export type PetType = "dog" | "cat" | "rabbit" | "hamster" | "bird";

// Estado de ánimo del avatar
export type PetMood = "happy" | "neutral" | "tired";

// Dificultad del hábito
export type Difficulty = "easy" | "medium" | "hard";

// Frecuencia del hábito
export type Frequency = 
  | { type: "daily"; timesPerDay: number }      // Varias veces al día
  | { type: "weekly"; timesPerWeek: number }    // X veces por semana
  | { type: "monthly"; timesPerMonth: number }  // X veces al mes
  | { type: "occasional" };                      // Sin frecuencia fija

// Definición de un hábito
export interface Habit {
  id: string;
  name: string;
  emoji: string;
  difficulty: Difficulty;
  frequency: Frequency;
  isCustom: boolean;  // true si lo creó el usuario
}

// Registro de completado de un hábito
export interface HabitLog {
  habitId: string;
  completedAt: string;  // ISO date string
}

// Racha de un hábito específico
export interface HabitStreak {
  habitId: string;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
}

// Estado completo de la mascota
export interface PetState {
  // Info básica
  name: string;
  type: PetType;
  photo: string | null;  // Base64 o URL de la foto
  
  // Progreso
  xp: number;
  level: number;
  mood: PetMood;
  
  // Hábitos
  habits: Habit[];
  habitLogs: HabitLog[];
  habitStreaks: HabitStreak[];
  
  // Metadata
  createdAt: string;
}

// Resultado de completar un hábito
export interface HabitCompletionResult {
  xpGained: number;
  newLevel: boolean;
  streakIncreased: boolean;
  currentStreak: number;
  hpBefore: number;
  hpAfter: number;
}