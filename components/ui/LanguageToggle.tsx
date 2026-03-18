"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-0.5 bg-gray-100 border border-gray-200 rounded-md p-0.5">
      <button
        onClick={() => setLocale("en")}
        className={cn(
          "px-2.5 py-1 rounded text-xs font-medium transition-colors",
          locale === "en"
            ? "bg-white text-gray-900 shadow-sm border border-gray-200"
            : "text-gray-500 hover:text-gray-700"
        )}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        onClick={() => setLocale("ko")}
        className={cn(
          "px-2.5 py-1 rounded text-xs font-medium transition-colors",
          locale === "ko"
            ? "bg-white text-gray-900 shadow-sm border border-gray-200"
            : "text-gray-500 hover:text-gray-700"
        )}
        aria-label="한국어로 전환"
      >
        KO
      </button>
    </div>
  );
}
