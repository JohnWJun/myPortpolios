import type { Metadata } from "next";
import { siteConfig } from "./config";

export function createMetadata(overrides?: Partial<Metadata>): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.author.name}`,
    },
    description: siteConfig.description,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.author.name }],
    creator: siteConfig.author.name,
    alternates: {
      canonical: siteConfig.url,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteConfig.url,
      title: siteConfig.title,
      description: siteConfig.description,
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.title,
      description: siteConfig.description,
    },
    robots: {
      index: true,
      follow: true,
    },
    ...overrides,
  };
}

export function createProjectMetadata(
  title: string,
  description: string,
  slug: string,
  date: string,
  tags: string[]
): Metadata {
  return createMetadata({
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/projects/${slug}`,
    },
    openGraph: {
      url: `${siteConfig.url}/projects/${slug}`,
      title,
      description,
      type: "article",
      publishedTime: date,
      tags,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  });
}
