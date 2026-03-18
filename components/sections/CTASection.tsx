"use client";

import { Mail } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { useLanguage } from "@/contexts/LanguageContext";

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 px-6 border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        <div className="bg-primary-600 rounded-2xl p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            {t.cta.heading}
          </h2>
          <p className="text-primary-100 text-base mb-8 max-w-md mx-auto leading-relaxed">
            {t.cta.description}
          </p>
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="inline-flex items-center gap-2 bg-white text-primary-600 hover:bg-primary-50 px-6 py-2.5 rounded-lg font-medium transition-colors text-sm"
          >
            <Mail className="w-4 h-4" />
            {t.cta.button}
          </a>
        </div>
      </div>
    </section>
  );
}
