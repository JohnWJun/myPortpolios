import { createMetadata } from "@/lib/metadata";
import { AboutContent } from "@/components/sections/AboutContent";

export const metadata = createMetadata({
  title: "About",
  description: "Learn more about Woohyun Jun — AI & Systems Engineer.",
  alternates: {
    canonical: "https://woohyunjun.dev/about",
  },
});

export default function AboutPage() {
  return <AboutContent />;
}
