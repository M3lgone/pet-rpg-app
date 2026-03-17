"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { usePet } from "@/hooks/usePet";
import { BottomNav } from "@/components/BottomNav";
import { SideMenu } from "@/components/SideMenu";
import { PetAvatar } from "@/components/PetAvatar";
import { PET_TYPES } from "@/lib/constants";

export default function ProfilePage() {
  const router = useRouter();
  const { pet, isLoading, hasPet, resetPet } = usePet();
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

  const totalCompletions = pet.habitLogs.length;
  const bestStreak = pet.habitStreaks.reduce((max, s) => Math.max(max, s.longestStreak), 0);

  const handleReset = () => {
    if (confirm("¿Estás seguro? Se borrarán todos los datos.")) {
      resetPet();
      router.replace("/onboarding");
    }
  };

  return (
    <>
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} pet={pet} />

      <main className="pb-24">
        <div className="bg-gradient-to-br from-violet-500 to-purple-600 pt-6 pb-16 px-4">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-6">
              <button onClick={() => setMenuOpen(true)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-white font-bold text-lg">Perfil</h1>
              <div className="w-10" />
            </div>

            <div className="flex flex-col items-center">
              {pet.photo ? (
                <img src={pet.photo} alt={pet.name} className="w-28 h-28 rounded-full border-4 border-white/30 object-cover shadow-xl" />
              ) : (
                <div className="w-28 h-28 bg-white/20 rounded-full p-2">
                  <PetAvatar type={pet.type} mood={pet.mood} level={pet.level} />
                </div>
              )}
              <h2 className="text-2xl font-bold text-white mt-3">{pet.name}</h2>
              <p className="text-white/80">{PET_TYPES[pet.type].emoji} {PET_TYPES[pet.type].name} • Nivel {pet.level}</p>
            </div>
          </div>
        </div>

        <div className="max-w-md mx-auto px-4 -mt-10">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl p-4 text-center shadow-lg">
              <div className="text-2xl font-bold text-violet-600">{pet.xp}</div>
              <div className="text-xs text-gray-500">XP Total</div>
            </div>
            <div className="bg-white rounded-2xl p-4 text-center shadow-lg">
              <div className="text-2xl font-bold text-orange-500">{bestStreak}</div>
              <div className="text-xs text-gray-500">Mejor Racha</div>
            </div>
            <div className="bg-white rounded-2xl p-4 text-center shadow-lg">
              <div className="text-2xl font-bold text-green-500">{totalCompletions}</div>
              <div className="text-xs text-gray-500">Completados</div>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Información</h3>
            <div className="space-y-3">
              <div className="flex justify-between"><span className="text-gray-500">Tipo</span><span className="font-medium">{PET_TYPES[pet.type].name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Nivel</span><span className="font-medium">{pet.level}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Estado</span><span className="font-medium">{pet.mood === "happy" ? "😊 Feliz" : pet.mood === "tired" ? "😴 Cansado" : "😐 Normal"}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Hábitos activos</span><span className="font-medium">{pet.habits.length}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Monedas</span><span className="font-medium">🪙 {Math.floor(pet.xp / 10)}</span></div>
            </div>
          </div>

          <button onClick={handleReset} className="mt-6 w-full py-3 text-red-500 text-sm font-medium hover:bg-red-50 rounded-xl transition-colors">
            🔄 Reiniciar todo
          </button>
        </div>
      </main>

      <BottomNav />
    </>
  );
}