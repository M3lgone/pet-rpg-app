"use client";

import { PetType, PetMood } from "@/lib/types";
import { PetAvatar } from "./PetAvatar";

interface PetHeaderProps {
  name: string;
  type: PetType;
  photo: string | null;
  mood: PetMood;
  level: number;
  xp: number;
  isAnimating?: boolean;
}

export function PetHeader({
  name,
  type,
  photo,
  mood,
  level,
  xp,
  isAnimating,
}: PetHeaderProps) {
  const xpProgress = xp % 100;
  const xpPercentage = xpProgress;

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-3xl shadow-sm">
      {/* Foto o Avatar */}
      <div className="relative">
        {photo ? (
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-violet-200 shadow-lg">
            <img
              src={photo}
              alt={name}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-20 h-20">
            <PetAvatar type={type} mood={mood} level={level} isAnimating={isAnimating} />
          </div>
        )}
        
        {/* Badge nivel */}
        <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-800 font-bold text-xs px-2 py-1 rounded-full shadow-md">
          Nv.{level}
        </div>
      </div>

      {/* Info */}
      <div className="flex-1">
        <h1 className="text-xl font-bold text-gray-800">{name}</h1>
        
        {/* Mini avatar si hay foto */}
        {photo && (
          <div className="flex items-center gap-1 mt-1">
            <div className="w-6 h-6">
              <PetAvatar type={type} mood={mood} level={level} />
            </div>
            <span className="text-xs text-gray-500">
              {mood === "happy" ? "¡Feliz!" : mood === "tired" ? "Te extraña..." : "Esperando..."}
            </span>
          </div>
        )}

        {/* Barra XP */}
        <div className="mt-2">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>XP</span>
            <span>{xpProgress}/100</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-400 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}