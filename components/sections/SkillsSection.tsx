"use client";

import { Section } from "@/components/ui/Section";
import { Brain, Zap, Database, Cloud } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const domainMeta = [
  {
    icon: Brain,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
  {
    icon: Zap,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: Database,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    icon: Cloud,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
];

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <Section className="py-16 border-t border-gray-200">
      <p className="text-xs font-mono text-gray-400 mb-1">
        {"// capabilities"}
      </p>
      <h2 className="text-2xl font-bold text-gray-900 mb-8">{t.skills.heading}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {t.skills.domains.map((domain, i) => {
          const meta = domainMeta[i];
          const Icon = meta.icon;
          return (
            <div
              key={domain.title}
              className={`p-5 rounded-xl border ${meta.border} bg-white hover:shadow-sm transition-shadow`}
            >
              <div className={`inline-flex p-2 rounded-lg ${meta.bg} mb-3`}>
                <Icon className={`w-4 h-4 ${meta.color}`} />
              </div>
              <h3 className={`font-semibold text-sm mb-2.5 ${meta.color}`}>
                {domain.title}
              </h3>
              <ul className="space-y-1">
                {domain.skills.map((skill) => (
                  <li key={skill} className="text-gray-500 text-xs leading-relaxed">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
