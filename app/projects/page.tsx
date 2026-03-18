import { createMetadata } from "@/lib/metadata";
import { getAllProjectMeta } from "@/lib/mdx";
import { sortByDate } from "@/lib/utils";
import { ProjectsPageContent } from "@/components/sections/ProjectsPageContent";

export const metadata = createMetadata({
  title: "Personal Projects",
  description:
    "A collection of personal AI systems, MarTech integrations, and SaaS architecture projects.",
  alternates: {
    canonical: "https://woohyunjun.dev/projects",
  },
});

export default function ProjectsPage() {
  const projects = sortByDate(getAllProjectMeta());
  return <ProjectsPageContent projects={projects} />;
}
