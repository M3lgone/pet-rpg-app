import { PetType, Habit, Difficulty } from "./types";

// === CONFIGURACIÓN DEL JUEGO ===

export const STORAGE_KEY = "pet-care-app-state";
export const XP_PER_LEVEL = 100;

// XP por dificultad
export const XP_BY_DIFFICULTY: Record<Difficulty, number> = {
  easy: 10,
  medium: 25,
  hard: 50,
};

// Colores por dificultad
export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: "green",
  medium: "yellow",
  hard: "red",
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: "Fácil",
  medium: "Medio",
  hard: "Difícil",
};

// === TIPOS DE MASCOTA ===

export const PET_TYPES: Record<PetType, { name: string; emoji: string }> = {
  dog: { name: "Perro", emoji: "🐕" },
  cat: { name: "Gato", emoji: "🐱" },
  rabbit: { name: "Conejo", emoji: "🐰" },
  hamster: { name: "Hámster", emoji: "🐹" },
  bird: { name: "Pájaro", emoji: "🐦" },
};

// === HÁBITOS PREDEFINIDOS POR TIPO ===

export const DEFAULT_HABITS: Record<PetType, Habit[]> = {
  dog: [
    {
      id: "dog-walk",
      name: "Paseo",
      emoji: "🦮",
      difficulty: "medium",
      frequency: { type: "daily", timesPerDay: 3 },
      isCustom: false,
    },
    {
      id: "dog-feed",
      name: "Alimentar",
      emoji: "🍖",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 2 },
      isCustom: false,
    },
    {
      id: "dog-bath",
      name: "Bañar",
      emoji: "🛁",
      difficulty: "hard",
      frequency: { type: "weekly", timesPerWeek: 1 },
      isCustom: false,
    },
    {
      id: "dog-brush",
      name: "Cepillar",
      emoji: "🪮",
      difficulty: "medium",
      frequency: { type: "weekly", timesPerWeek: 2 },
      isCustom: false,
    },
    {
      id: "dog-play",
      name: "Jugar",
      emoji: "🎾",
      difficulty: "medium",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "dog-vet",
      name: "Veterinario",
      emoji: "🏥",
      difficulty: "hard",
      frequency: { type: "occasional" },
      isCustom: false,
    },
  ],
  cat: [
    {
      id: "cat-litter",
      name: "Limpiar arenero",
      emoji: "🧹",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "cat-feed",
      name: "Alimentar",
      emoji: "🐟",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 2 },
      isCustom: false,
    },
    {
      id: "cat-brush",
      name: "Cepillar",
      emoji: "🪮",
      difficulty: "medium",
      frequency: { type: "weekly", timesPerWeek: 2 },
      isCustom: false,
    },
    {
      id: "cat-play",
      name: "Jugar",
      emoji: "🪶",
      difficulty: "medium",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "cat-nails",
      name: "Cortar uñas",
      emoji: "✂️",
      difficulty: "hard",
      frequency: { type: "monthly", timesPerMonth: 1 },
      isCustom: false,
    },
    {
      id: "cat-vet",
      name: "Veterinario",
      emoji: "🏥",
      difficulty: "hard",
      frequency: { type: "occasional" },
      isCustom: false,
    },
  ],
  rabbit: [
    {
      id: "rabbit-cage",
      name: "Limpiar jaula",
      emoji: "🧹",
      difficulty: "medium",
      frequency: { type: "weekly", timesPerWeek: 2 },
      isCustom: false,
    },
    {
      id: "rabbit-feed",
      name: "Alimentar",
      emoji: "🥕",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 2 },
      isCustom: false,
    },
    {
      id: "rabbit-brush",
      name: "Cepillar",
      emoji: "🪮",
      difficulty: "medium",
      frequency: { type: "weekly", timesPerWeek: 2 },
      isCustom: false,
    },
    {
      id: "rabbit-play",
      name: "Jugar",
      emoji: "🐇",
      difficulty: "medium",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "rabbit-nails",
      name: "Cortar uñas",
      emoji: "✂️",
      difficulty: "hard",
      frequency: { type: "monthly", timesPerMonth: 1 },
      isCustom: false,
    },
    {
      id: "rabbit-vet",
      name: "Veterinario",
      emoji: "🏥",
      difficulty: "hard",
      frequency: { type: "occasional" },
      isCustom: false,
    },
  ],
  hamster: [
    {
      id: "hamster-cage",
      name: "Limpiar jaula",
      emoji: "🧹",
      difficulty: "medium",
      frequency: { type: "weekly", timesPerWeek: 1 },
      isCustom: false,
    },
    {
      id: "hamster-feed",
      name: "Alimentar",
      emoji: "🌻",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "hamster-water",
      name: "Cambiar agua",
      emoji: "💧",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "hamster-play",
      name: "Jugar",
      emoji: "🎡",
      difficulty: "medium",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "hamster-vet",
      name: "Veterinario",
      emoji: "🏥",
      difficulty: "hard",
      frequency: { type: "occasional" },
      isCustom: false,
    },
  ],
  bird: [
    {
      id: "bird-cage",
      name: "Limpiar jaula",
      emoji: "🧹",
      difficulty: "medium",
      frequency: { type: "weekly", timesPerWeek: 2 },
      isCustom: false,
    },
    {
      id: "bird-feed",
      name: "Alimentar",
      emoji: "🌾",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 2 },
      isCustom: false,
    },
    {
      id: "bird-water",
      name: "Cambiar agua",
      emoji: "💧",
      difficulty: "easy",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "bird-fly",
      name: "Sacar a volar",
      emoji: "🕊️",
      difficulty: "medium",
      frequency: { type: "daily", timesPerDay: 1 },
      isCustom: false,
    },
    {
      id: "bird-vet",
      name: "Veterinario",
      emoji: "🏥",
      difficulty: "hard",
      frequency: { type: "occasional" },
      isCustom: false,
    },
  ],
};
