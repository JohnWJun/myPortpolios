"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden border-b border-gray-200">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/main_banner.png"
          alt="Banner"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
        <p className="text-blue-300 text-sm font-medium mb-4 tracking-wide">
          {t.hero.badge}
        </p>

        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-5 tracking-tight max-w-2xl">
          {t.hero.headline1}
          <span className="text-blue-300"> {t.hero.headlineAccent}</span>
          <br />
          {t.hero.headline2}
        </h1>

        <p className="text-base text-gray-300 max-w-lg mb-8 leading-relaxed">
          {t.hero.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            {t.hero.viewProjects}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 border border-white/40 hover:border-white/70 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors bg-white/10 hover:bg-white/20 backdrop-blur-sm"
          >
            {t.hero.aboutMe}
          </Link>
        </div>
      </div>
    </section>
  );
}
