"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { usePet } from "@/hooks/usePet";
import { PetType } from "@/lib/types";
import { PET_TYPES } from "@/lib/constants";
import { PetAvatar } from "@/components/PetAvatar";

type Step = "type" | "photo" | "name";

export default function Onboarding() {
  const router = useRouter();
  const { hasPet, isLoading, createPet } = usePet();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<Step>("type");
  const [selectedType, setSelectedType] = useState<PetType | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoading && hasPet) {
      router.replace("/");
    }
  }, [isLoading, hasPet, router]);

  const handleSelectType = (type: PetType) => {
    setSelectedType(type);
    setStep("photo");
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError("¿Cómo se llama tu mascota?"); return; }
    if (trimmed.length > 20) { setError("Nombre muy largo (máx. 20)"); return; }
    if (!selectedType) { setError("Selecciona un tipo"); return; }
    createPet(trimmed, selectedType, photo);
    router.replace("/");
  };

  if (isLoading) return null;

  if (step === "type") {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-violet-50 to-purple-50">
        <div className="text-center w-full max-w-md">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">¡Bienvenido! 🐾</h1>
          <p className="text-gray-500 mb-8">¿Qué tipo de mascota tienes?</p>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(PET_TYPES) as PetType[]).map((type) => (
              <button key={type} onClick={() => handleSelectType(type)} className="flex flex-col items-center gap-2 p-4 bg-white border-2 border-gray-100 rounded-2xl hover:border-violet-400 hover:-translate-y-1 active:scale-95 transition-all shadow-sm hover:shadow-lg">
                <span className="text-4xl">{PET_TYPES[type].emoji}</span>
                <span className="text-sm text-gray-600">{PET_TYPES[type].name}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (step === "photo") {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-violet-50 to-purple-50">
        <div className="text-center w-full max-w-sm">
          <button onClick={() => setStep("type")} className="text-gray-500 mb-6 hover:text-gray-700">← Volver</button>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">¿Tienes una foto?</h1>
          <p className="text-gray-500 mb-6">Opcional - siempre puedes añadirla después</p>
          <div className="mb-6">
            {photo ? (
              <div className="relative w-32 h-32 mx-auto">
                <img src={photo} alt="Tu mascota" className="w-full h-full object-cover rounded-full border-4 border-violet-200" />
                <button onClick={() => setPhoto(null)} className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full text-sm hover:bg-red-600">✕</button>
              </div>
            ) : (
              <div className="w-32 h-32 mx-auto"><PetAvatar type={selectedType!} mood="happy" /></div>
            )}
          </div>
          <div className="space-y-3">
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            {!photo ? (
              <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 px-6 bg-white border-2 border-violet-200 text-violet-600 font-semibold rounded-2xl hover:bg-violet-50 transition-colors">📷 Subir foto</button>
            ) : (
              <button onClick={() => fileInputRef.current?.click()} className="w-full py-3 px-6 bg-white border-2 border-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-gray-50 transition-colors">🔄 Cambiar foto</button>
            )}
            <button onClick={() => setStep("name")} className="w-full py-3 px-6 bg-gradient-to-r from-violet-500 to-purple-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              {photo ? "Continuar →" : "Saltar por ahora →"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-violet-50 to-purple-50">
      <div className="text-center w-full max-w-sm">
        <button onClick={() => setStep("photo")} className="text-gray-500 mb-6 hover:text-gray-700">← Volver</button>
        <div className="mb-4">
          {photo ? (
            <img src={photo} alt="Tu mascota" className="w-24 h-24 mx-auto object-cover rounded-full border-4 border-violet-200" />
          ) : (
            <div className="w-24 h-24 mx-auto animate-bounce"><PetAvatar type={selectedType!} mood="happy" /></div>
          )}
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">¿Cómo se llama?</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input type="text" value={name} onChange={(e) => { setName(e.target.value); setError(""); }} placeholder="Nombre de tu mascota" maxLength={20} autoFocus className="w-full px-4 py-3 text-xl text-center border-2 border-gray-200 rounded-2xl focus:border-violet-400 focus:outline-none transition-colors" />
            {error && <p className="text-rose-500 text-sm mt-2">{error}</p>}
          </div>
          <button type="submit" disabled={!name.trim()} className="w-full py-3 px-6 bg-gradient-to-r from-violet-500 to-purple-500 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-98 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
            ¡Empezar! 🚀
          </button>
        </form>
      </div>
    </main>
  );
}