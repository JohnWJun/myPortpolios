"use client";

import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  stack: string[];
}

export function TechStack({ stack }: Props) {
  const { t } = useLanguage();

  if (!stack || stack.length === 0) return null;

  return (
    <div className="mb-8 pb-8 border-b border-gray-200">
      <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
        {t.project.techStackLabel}
      </h2>
      <div className="flex flex-wrap gap-2">
        {stack.map((tech) => (
          <span
            key={tech}
            className="inline-flex items-center px-3 py-1 rounded-md bg-gray-100 border border-gray-200 text-gray-600 text-xs font-mono"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
