import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/mdx";
import { mdxComponents } from "@/components/mdx/MDXComponents";
import { LocalizedMDXContent } from "@/components/mdx/LocalizedMDXContent";
import { ProjectHero } from "@/components/portfolio/ProjectHero";
import { TechStack } from "@/components/portfolio/TechStack";
import { Section } from "@/components/ui/Section";
import { ProjectGeoPanel } from "@/components/geo/ProjectGeoPanel";
import { JsonLd } from "@/components/seo/JsonLd";
import { createProjectMetadata } from "@/lib/metadata";
import {
  getProjectFaq,
  getProjectSeo,
  getProjectSummaryFields,
  getRelatedProjects,
} from "@/lib/project-geo";
import {
  breadcrumbStructuredData,
  faqStructuredData,
  projectStructuredData,
} from "@/lib/structured-data";
import { siteConfig } from "@/lib/config";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import type { ReactNode } from "react";

interface Props {
  params: Promise<{ slug: string }>;
}

const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeHighlight, rehypeSlug],
  },
};

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = getProjectBySlug(slug);
    const seo = getProjectSeo(project);
    return createProjectMetadata(
      seo.title,
      seo.description,
      slug,
      project.date,
      project.tags
    );
  } catch {
    return { title: "Project Not Found" };
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  let enProject;
  try {
    enProject = getProjectBySlug(slug);
  } catch {
    notFound();
  }

  const koProject = getProjectBySlug(slug, "ko");
  const seo = getProjectSeo(enProject);
  const summaryFields = getProjectSummaryFields(enProject);
  const faq = getProjectFaq(enProject);
  const relatedProjects = getRelatedProjects(enProject);
  const metadataSnippet = [
    `<title>${seo.title} | ${siteConfig.author.name}</title>`,
    `<meta name="description" content="${seo.description}" />`,
    `<link rel="canonical" href="${siteConfig.url}/projects/${slug}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:title" content="${seo.title}" />`,
    `<meta property="og:description" content="${seo.description}" />`,
  ].join("\n");
  const projectJsonLdSnippet = JSON.stringify(
    projectStructuredData(enProject, faq),
    null,
    2
  );
  const faqJsonLdSnippet = JSON.stringify(faqStructuredData(faq), null, 2);

  // Compile English MDX
  const { content: enContent } = await compileMDX({
    source: enProject.content,
    components: mdxComponents,
    options: mdxOptions,
  });

  // Compile Korean MDX if available
  let koContent: ReactNode | null = null;
  if (koProject) {
    const compiled = await compileMDX({
      source: koProject.content,
      components: mdxComponents,
      options: mdxOptions,
    });
    koContent = compiled.content;
  }

  return (
    <article>
      <JsonLd
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: enProject.title, path: `/projects/${slug}` },
        ])}
      />
      <JsonLd data={projectStructuredData(enProject, faq)} />
      <JsonLd data={faqStructuredData(faq)} />
      <ProjectHero enProject={enProject} koProject={koProject} />
      <Section className="py-12 max-w-3xl space-y-8">
        <ProjectGeoPanel
          fields={summaryFields}
          faq={faq}
          relatedProjects={relatedProjects}
          backstage={{
            metadata: metadataSnippet,
            projectJsonLd: projectJsonLdSnippet,
            faqJsonLd: faqJsonLdSnippet,
          }}
        >
          <TechStack stack={enProject.techStack} />
          <div className="mt-8 prose prose-gray prose-base max-w-none">
            <LocalizedMDXContent enContent={enContent} koContent={koContent} />
          </div>
        </ProjectGeoPanel>
      </Section>
    </article>
  );
}
