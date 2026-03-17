"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", icon: "🔄", label: "Hábitos" },
  { href: "/dailies", icon: "📅", label: "Dailies" },
  { href: "/tasks", icon: "✅", label: "Tareas" },
  { href: "/profile", icon: "👤", label: "Perfil" },
];

export function BottomNav() {
  const pathname = usePathname();

  if (pathname === "/onboarding") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="max-w-md mx-auto flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${isActive ? "text-violet-600" : "text-gray-400"}`}
            >
              <span className="text-2xl mb-0.5">{tab.icon}</span>
              <span className={`text-xs font-medium ${isActive ? "text-violet-600" : "text-gray-500"}`}>{tab.label}</span>
            </Link>
          );
        })}
      </div>
      
      <Link
        href="/habits/new"
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl rotate-45 flex items-center justify-center shadow-lg shadow-violet-300 hover:shadow-xl hover:scale-105 transition-all"
      >
        <span className="text-white text-2xl font-bold -rotate-45">+</span>
      </Link>
    </nav>
  );
}