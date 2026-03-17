"use client";

import { useState, useEffect, useCallback } from "react";
import {
  PetState,
  PetType,
  Habit,
  HabitCompletionResult,
  HabitStreak,
} from "@/lib/types";
import {
  STORAGE_KEY,
  DEFAULT_HABITS,
  XP_BY_DIFFICULTY,
} from "@/lib/constants";
import {
  getTodayString,
  calculateLevel,
  calculateMood,
  canCompleteHabit,
  daysBetween,
  generateId,
  calculateHealth,
} from "@/lib/utils";

// === HOOK PRINCIPAL ===

export function usePet() {
  const [pet, setPet] = useState<PetState | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastCompletion, setLastCompletion] = useState<HabitCompletionResult | null>(null);

  // Cargar de localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed: PetState = JSON.parse(saved);
        // Actualizar mood
        const lastLog = parsed.habitLogs[parsed.habitLogs.length - 1];
        parsed.mood = calculateMood(lastLog?.completedAt || null);
        setPet(parsed);
      } catch (e) {
        console.error("Error loading pet:", e);
      }
    }
    setIsLoading(false);
  }, []);

  // Guardar en localStorage
  useEffect(() => {
    if (pet && !isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pet));
    }
  }, [pet, isLoading]);

  // Crear nueva mascota
  const createPet = useCallback(
    (name: string, type: PetType, photo: string | null) => {
      const defaultHabits = DEFAULT_HABITS[type];
      
      // Inicializar rachas para cada hábito
      const habitStreaks: HabitStreak[] = defaultHabits.map((habit) => ({
        habitId: habit.id,
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
      }));

      const newPet: PetState = {
        name: name.trim(),
        type,
        photo,
        xp: 0,
        level: 1,
        mood: "neutral",
        habits: defaultHabits,
        habitLogs: [],
        habitStreaks,
        createdAt: new Date().toISOString(),
      };
      
      setPet(newPet);
    },
    []
  );

  // Completar un hábito
  const completeHabit = useCallback(
    (habitId: string): HabitCompletionResult | null => {
      if (!pet) return null;

      const habit = pet.habits.find((h) => h.id === habitId);
      if (!habit) return null;

      // Verificar si se puede completar
      if (!canCompleteHabit(habitId, habit.frequency, pet.habitLogs)) {
        return null;
      }

      const today = getTodayString();
      const now = new Date().toISOString();

      // HP antes de aplicar cambios
      const { currentHealth: hpBefore, maxHealth } = calculateHealth(
        pet.habitLogs,
        pet.habitStreaks
      );

      // Calcular XP
      const xpGained = XP_BY_DIFFICULTY[habit.difficulty];
      const newXp = pet.xp + xpGained;
      const newLevel = calculateLevel(newXp);
      const leveledUp = newLevel > pet.level;

      // Actualizar racha
      const streakIndex = pet.habitStreaks.findIndex(
        (s) => s.habitId === habitId
      );
      const currentStreakData = pet.habitStreaks[streakIndex] || {
        habitId,
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
      };

      let newStreak = currentStreakData.currentStreak;
      let streakIncreased = false;

      // Calcular nueva racha
      if (!currentStreakData.lastCompletedDate) {
        newStreak = 1;
        streakIncreased = true;
      } else {
        const daysSinceLastCompletion = daysBetween(
          currentStreakData.lastCompletedDate,
          today
        );
        
        if (daysSinceLastCompletion === 0) {
          // Ya completado hoy, no aumenta racha
          newStreak = currentStreakData.currentStreak;
        } else if (daysSinceLastCompletion === 1) {
          // Día consecutivo
          newStreak = currentStreakData.currentStreak + 1;
          streakIncreased = true;
        } else {
          // Se rompió la racha
          newStreak = 1;
          streakIncreased = true;
        }
      }

      const newLongestStreak = Math.max(
        newStreak,
        currentStreakData.longestStreak
      );

      // Actualizar streaks
      const newStreaks = [...pet.habitStreaks];
      if (streakIndex >= 0) {
        newStreaks[streakIndex] = {
          ...currentStreakData,
          currentStreak: newStreak,
          longestStreak: newLongestStreak,
          lastCompletedDate: today,
        };
      } else {
        newStreaks.push({
          habitId,
          currentStreak: newStreak,
          longestStreak: newLongestStreak,
          lastCompletedDate: today,
        });
      }

      const updatedPet: PetState = {
        ...pet,
        xp: newXp,
        level: newLevel,
        mood: "happy",
        habitLogs: [...pet.habitLogs, { habitId, completedAt: now }],
        habitStreaks: newStreaks,
      };

      // HP después de aplicar cambios
      const { currentHealth: hpAfter } = calculateHealth(
        updatedPet.habitLogs,
        updatedPet.habitStreaks
      );

      setPet(updatedPet);

      const result: HabitCompletionResult = {
        xpGained,
        newLevel: leveledUp,
        streakIncreased,
        currentStreak: newStreak,
        hpBefore,
        hpAfter,
      };

      setLastCompletion(result);
      setTimeout(() => setLastCompletion(null), 2000);

      return result;
    },
    [pet]
  );

  // Añadir hábito personalizado
  const addCustomHabit = useCallback(
    (habit: Omit<Habit, "id" | "isCustom">) => {
      if (!pet) return;

      const newHabit: Habit = {
        ...habit,
        id: generateId(),
        isCustom: true,
      };

      const newStreak: HabitStreak = {
        habitId: newHabit.id,
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
      };

      setPet({
        ...pet,
        habits: [...pet.habits, newHabit],
        habitStreaks: [...pet.habitStreaks, newStreak],
      });
    },
    [pet]
  );

  // Eliminar hábito (solo personalizados)
  const removeHabit = useCallback(
    (habitId: string) => {
      if (!pet) return;

      const habit = pet.habits.find((h) => h.id === habitId);
      if (!habit || !habit.isCustom) return;

      setPet({
        ...pet,
        habits: pet.habits.filter((h) => h.id !== habitId),
        habitStreaks: pet.habitStreaks.filter((s) => s.habitId !== habitId),
        habitLogs: pet.habitLogs.filter((l) => l.habitId !== habitId),
      });
    },
    [pet]
  );

  // Actualizar foto
  const updatePhoto = useCallback(
    (photo: string | null) => {
      if (!pet) return;
      setPet({ ...pet, photo });
    },
    [pet]
  );

  // Reset (para testing)
  const resetPet = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setPet(null);
  }, []);

  // Obtener racha de un hábito
  const getHabitStreak = useCallback(
    (habitId: string): HabitStreak | null => {
      if (!pet) return null;
      return pet.habitStreaks.find((s) => s.habitId === habitId) || null;
    },
    [pet]
  );

  return {
    pet,
    isLoading,
    hasPet: !!pet,
    lastCompletion,
    createPet,
    completeHabit,
    addCustomHabit,
    removeHabit,
    updatePhoto,
    resetPet,
    getHabitStreak,
  };
}