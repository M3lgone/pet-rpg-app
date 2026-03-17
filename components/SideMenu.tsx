"use client";

import { useEffect } from "react";
import Link from "next/link";
import { PetAvatar } from "./PetAvatar";
import { PetState } from "@/lib/types";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  pet: PetState | null;
}

const menuSections = [
  {
    title: "MASCOTA",
    items: [
      { href: "/profile", icon: "📊", label: "Estadísticas" },
      { href: "/achievements", icon: "🏆", label: "Logros" },
    ],
  },
  {
    title: "CONFIGURACIÓN",
    items: [
      { href: "/settings", icon: "⚙️", label: "Ajustes" },
    ],
  },
];

export function SideMenu({ isOpen, onClose, pet }: SideMenuProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <div className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={onClose} />

      <div className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="bg-gradient-to-br from-violet-500 to-purple-600 p-6 text-white">
          <div className="flex items-center gap-4">
            {pet ? (
              <>
                {pet.photo ? (
                  <img src={pet.photo} alt={pet.name} className="w-16 h-16 rounded-full border-2 border-white/30 object-cover" />
                ) : (
                  <div className="w-16 h-16 bg-white/20 rounded-full p-1">
                    <PetAvatar type={pet.type} mood={pet.mood} level={pet.level} />
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-bold">{pet.name}</h2>
                  <p className="text-white/80 text-sm">Nivel {pet.level}</p>
                </div>
              </>
            ) : (
              <div className="text-white/80">No hay mascota</div>
            )}
          </div>
        </div>

        <div className="overflow-y-auto h-[calc(100%-120px)] py-2">
          {menuSections.map((section) => (
            <div key={section.title} className="mb-2">
              <h3 className="px-6 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">{section.title}</h3>
              {section.items.map((item) => (
                <Link key={item.href} href={item.href} onClick={onClose} className="flex items-center gap-4 px-6 py-3 hover:bg-gray-50 transition-colors">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-gray-700">{item.label}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}