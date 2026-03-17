import { XP_PER_LEVEL } from "./constants";
import { PetMood, Frequency, HabitLog, HabitStreak } from "./types";

// === UTILIDADES ===

export const getTodayString = (): string => {
  return new Date().toISOString().split("T")[0];
};

export const calculateLevel = (xp: number): number => {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
};

export const calculateXpProgress = (xp: number): number => {
  return xp % XP_PER_LEVEL;
};

export const daysBetween = (date1: string, date2: string): number => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diff = Math.abs(d2.getTime() - d1.getTime());
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

// Calcular salud (HP) basada en actividad reciente y rachas
export const calculateHealth = (
  habitLogs: HabitLog[],
  habitStreaks: HabitStreak[]
): {
  currentHealth: number;
  maxHealth: number;
  healthPercentage: number;
} => {
  const MAX_HEALTH = 50;

  // Última actividad (por fecha de completado)
  const lastLog = habitLogs[habitLogs.length - 1] ?? null;
  const lastActivityDate = lastLog
    ? lastLog.completedAt.split("T")[0]
    : null;

  const today = getTodayString();

  let baseHealth: number;

  if (!lastActivityDate) {
    // Mascota recién creada o sin actividad: punto medio suave
    baseHealth = 25;
  } else {
    const days = daysBetween(lastActivityDate, today);

    if (days === 0) {
      baseHealth = 35;
    } else if (days === 1) {
      baseHealth = 25;
    } else {
      baseHealth = 15;
    }
  }

  // Bonus por rachas con rendimientos decrecientes
  const totalCurrentStreak = habitStreaks.reduce(
    (sum, streak) => sum + streak.currentStreak,
    0
  );

  const cappedStreak = Math.min(totalCurrentStreak, 100);
  const streakBonus = Math.min(
    15,
    Math.floor(Math.sqrt(cappedStreak) * 2)
  );

  const rawHealth = baseHealth + streakBonus;
  const currentHealth = Math.max(
    0,
    Math.min(MAX_HEALTH, rawHealth)
  );
  const healthPercentage = (currentHealth / MAX_HEALTH) * 100;

  return {
    currentHealth,
    maxHealth: MAX_HEALTH,
    healthPercentage,
  };
};

// Calcular mood basado en actividad reciente
export const calculateMood = (
  lastActivityDate: string | null
): PetMood => {
  if (!lastActivityDate) return "neutral";
  
  const today = getTodayString();
  const days = daysBetween(lastActivityDate, today);
  
  if (days === 0) return "happy";
  if (days === 1) return "neutral";
  return "tired";
};

// Contar completados de un hábito hoy
export const getCompletionsToday = (
  habitId: string,
  logs: HabitLog[]
): number => {
  const today = getTodayString();
  return logs.filter(
    (log) => log.habitId === habitId && log.completedAt.startsWith(today)
  ).length;
};

// Contar completados de un hábito esta semana
export const getCompletionsThisWeek = (
  habitId: string,
  logs: HabitLog[]
): number => {
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay()); // Domingo
  startOfWeek.setHours(0, 0, 0, 0);
  
  return logs.filter((log) => {
    if (log.habitId !== habitId) return false;
    const logDate = new Date(log.completedAt);
    return logDate >= startOfWeek;
  }).length;
};

// Contar completados de un hábito este mes
export const getCompletionsThisMonth = (
  habitId: string,
  logs: HabitLog[]
): number => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  
  return logs.filter((log) => {
    if (log.habitId !== habitId) return false;
    const logDate = new Date(log.completedAt);
    return logDate >= startOfMonth;
  }).length;
};

// Verificar si se puede completar un hábito (según frecuencia)
export const canCompleteHabit = (
  habitId: string,
  frequency: Frequency,
  logs: HabitLog[]
): boolean => {
  switch (frequency.type) {
    case "daily":
      return getCompletionsToday(habitId, logs) < frequency.timesPerDay;
    case "weekly":
      return getCompletionsThisWeek(habitId, logs) < frequency.timesPerWeek;
    case "monthly":
      return getCompletionsThisMonth(habitId, logs) < frequency.timesPerMonth;
    case "occasional":
      return true; // Siempre se puede completar
  }
};

// Obtener texto de progreso del hábito
export const getHabitProgressText = (
  habitId: string,
  frequency: Frequency,
  logs: HabitLog[]
): string => {
  switch (frequency.type) {
    case "daily": {
      const done = getCompletionsToday(habitId, logs);
      return `${done}/${frequency.timesPerDay} hoy`;
    }
    case "weekly": {
      const done = getCompletionsThisWeek(habitId, logs);
      return `${done}/${frequency.timesPerWeek} esta semana`;
    }
    case "monthly": {
      const done = getCompletionsThisMonth(habitId, logs);
      return `${done}/${frequency.timesPerMonth} este mes`;
    }
    case "occasional":
      return "Cuando toque";
  }
};

// Generar ID único
export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};