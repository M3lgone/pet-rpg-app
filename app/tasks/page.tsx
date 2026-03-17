"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePet } from "@/hooks/usePet";
import { TopHeader } from "@/components/TopHeader";
import { BottomNav } from "@/components/BottomNav";
import { SideMenu } from "@/components/SideMenu";

export default function TasksPage() {
  const router = useRouter();
  const { pet, isLoading, hasPet } = usePet();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !hasPet) {
      router.replace("/onboarding");
    }
  }, [isLoading, hasPet, router]);

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <span className="text-5xl animate-bounce">🐾</span>
      </main>
    );
  }

  if (!pet) return null;

  const tasks = pet.habits.filter(h => h.frequency.type === "occasional");

  return (
    <>
      <TopHeader pet={pet} onMenuClick={() => setMenuOpen(true)} />
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} pet={pet} />

      <main className="pb-24 pt-2">
        <div className="max-w-md mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <span className="text-xl">✅</span>
              Tareas
            </h2>
            <span className="text-xs text-gray-400">{tasks.length} tareas</span>
          </div>

          <div className="bg-green-50 border border-green-100 rounded-xl p-3 mb-4">
            <p className="text-sm text-green-700">
              <span className="font-semibold">✅ Tareas</span> son cosas puntuales como visitas al veterinario.
            </p>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <button className="w-8 h-8 rounded-lg border-2 border-green-300 flex items-center justify-center hover:bg-green-50 transition-colors"></button>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{task.emoji}</span>
                    <span className="font-medium text-gray-800">{task.name}</span>
                  </div>
                  <span className="text-xs text-gray-400">Tarea ocasional</span>
                </div>
              </div>
            ))}
          </div>

          {tasks.length === 0 && (
            <div className="text-center py-12">
              <span className="text-5xl mb-4 block">✅</span>
              <h3 className="font-semibold text-gray-700 mb-2">No hay tareas pendientes</h3>
              <p className="text-gray-500 text-sm">¡Buen trabajo! Añade nuevas tareas con el botón +</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </>
  );
}