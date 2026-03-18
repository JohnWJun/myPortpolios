"use client";

import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <Section className="py-40 text-center">
      <p className="text-primary-600 text-sm font-mono mb-4">{t.notFound.code}</p>
      <h1 className="text-3xl font-bold text-gray-900 mb-3">{t.notFound.heading}</h1>
      <p className="text-gray-500 mb-8 text-sm">{t.notFound.description}</p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
      >
        {t.notFound.goHome}
      </Link>
    </Section>
  );
}
