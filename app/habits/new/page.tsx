"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePet } from "@/hooks/usePet";
import { Difficulty, Frequency } from "@/lib/types";

const EMOJIS = ["🦴", "🍖", "🎾", "🛁", "💊", "🏥", "🪥", "✂️", "🧹", "🎀", "❤️", "⭐"];

const DIFFICULTIES: { value: Difficulty; label: string; stars: number }[] = [
  { value: "easy", label: "Fácil", stars: 1 },
  { value: "medium", label: "Medio", stars: 2 },
  { value: "hard", label: "Difícil", stars: 3 },
];

const FREQUENCY_TYPES = [
  { value: "daily", label: "Diario" },
  { value: "weekly", label: "Semanal" },
  { value: "monthly", label: "Mensual" },
  { value: "occasional", label: "Ocasional" },
];

export default function NewHabitPage() {
  const router = useRouter();
  const { addCustomHabit, pet } = usePet();

  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("🦴");
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [frequencyType, setFrequencyType] = useState<"daily" | "weekly" | "monthly" | "occasional">("daily");
  const [timesPerDay, setTimesPerDay] = useState(1);
  const [timesPerWeek, setTimesPerWeek] = useState(1);
  const [timesPerMonth, setTimesPerMonth] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    let frequency: Frequency;
    switch (frequencyType) {
      case "daily": frequency = { type: "daily", timesPerDay }; break;
      case "weekly": frequency = { type: "weekly", timesPerWeek }; break;
      case "monthly": frequency = { type: "monthly", timesPerMonth }; break;
      default: frequency = { type: "occasional" };
    }

    addCustomHabit({ name: name.trim(), emoji, difficulty, frequency });
    router.back();
  };

  if (!pet) {
    router.replace("/onboarding");
    return null;
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="font-bold text-gray-800">Nuevo Hábito</h1>
          <button onClick={handleSubmit} disabled={!name.trim()} className="text-violet-600 font-semibold disabled:opacity-40">Crear</button>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 space-y-6">
        <div className="bg-violet-500 rounded-2xl p-4">
          <label className="block text-white/80 text-sm mb-2">Nombre del hábito</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: Cepillar dientes" className="w-full bg-violet-400/50 text-white placeholder-white/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/50" autoFocus />
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="block text-gray-700 font-medium mb-3">Icono</label>
          <div className="grid grid-cols-6 gap-2">
            {EMOJIS.map((e) => (
              <button key={e} type="button" onClick={() => setEmoji(e)} className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all ${emoji === e ? "bg-violet-100 ring-2 ring-violet-500" : "bg-gray-50 hover:bg-gray-100"}`}>{e}</button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="block text-gray-700 font-medium mb-3">Dificultad</label>
          <div className="grid grid-cols-3 gap-2">
            {DIFFICULTIES.map((d) => (
              <button key={d.value} type="button" onClick={() => setDifficulty(d.value)} className={`py-3 rounded-xl text-center transition-all ${difficulty === d.value ? "bg-violet-500 text-white" : "bg-gray-50 text-gray-600 hover:bg-gray-100"}`}>
                <div className="text-lg mb-1">{"⭐".repeat(d.stars)}</div>
                <div className="text-sm font-medium">{d.label}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="block text-gray-700 font-medium mb-3">Frecuencia</label>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {FREQUENCY_TYPES.map((f) => (
              <button key={f.value} type="button" onClick={() => setFrequencyType(f.value as any)} className={`py-3 rounded-xl text-center transition-all ${frequencyType === f.value ? "bg-violet-500 text-white" : "bg-gray-50 text-gray-600 hover:bg-gray-100"}`}>{f.label}</button>
            ))}
          </div>

          {frequencyType === "daily" && (
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3">
              <span className="text-gray-600">Veces por día</span>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setTimesPerDay(Math.max(1, timesPerDay - 1))} className="w-8 h-8 bg-white rounded-lg shadow text-gray-600">-</button>
                <span className="font-semibold w-6 text-center">{timesPerDay}</span>
                <button type="button" onClick={() => setTimesPerDay(Math.min(10, timesPerDay + 1))} className="w-8 h-8 bg-white rounded-lg shadow text-gray-600">+</button>
              </div>
            </div>
          )}

          {frequencyType === "weekly" && (
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3">
              <span className="text-gray-600">Veces por semana</span>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setTimesPerWeek(Math.max(1, timesPerWeek - 1))} className="w-8 h-8 bg-white rounded-lg shadow text-gray-600">-</button>
                <span className="font-semibold w-6 text-center">{timesPerWeek}</span>
                <button type="button" onClick={() => setTimesPerWeek(Math.min(7, timesPerWeek + 1))} className="w-8 h-8 bg-white rounded-lg shadow text-gray-600">+</button>
              </div>
            </div>
          )}

          {frequencyType === "monthly" && (
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3">
              <span className="text-gray-600">Veces por mes</span>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setTimesPerMonth(Math.max(1, timesPerMonth - 1))} className="w-8 h-8 bg-white rounded-lg shadow text-gray-600">-</button>
                <span className="font-semibold w-6 text-center">{timesPerMonth}</span>
                <button type="button" onClick={() => setTimesPerMonth(Math.min(30, timesPerMonth + 1))} className="w-8 h-8 bg-white rounded-lg shadow text-gray-600">+</button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="block text-gray-700 font-medium mb-3">Vista previa</label>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <span className="text-3xl">{emoji}</span>
            <div>
              <div className="font-medium text-gray-800">{name || "Nombre del hábito"}</div>
              <div className="text-xs text-gray-500">
                {difficulty === "easy" ? "🟢 Fácil" : difficulty === "medium" ? "🟡 Medio" : "🔴 Difícil"} • {frequencyType === "daily" ? `${timesPerDay}x al día` : frequencyType === "weekly" ? `${timesPerWeek}x por semana` : frequencyType === "monthly" ? `${timesPerMonth}x al mes` : "Ocasional"}
              </div>
            </div>
          </div>
        </div>

        <button type="submit" disabled={!name.trim()} className="w-full py-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-semibold rounded-2xl shadow-lg shadow-violet-200 disabled:opacity-50 disabled:shadow-none hover:shadow-xl transition-all">
          Crear Hábito
        </button>
      </form>
    </main>
  );
}