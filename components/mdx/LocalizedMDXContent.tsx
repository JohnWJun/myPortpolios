"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  enContent: ReactNode;
  koContent: ReactNode | null;
}

export function LocalizedMDXContent({ enContent, koContent }: Props) {
  const { locale } = useLanguage();
  return <>{locale === "ko" && koContent ? koContent : enContent}</>;
}
