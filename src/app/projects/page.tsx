import type { Metadata } from "next";

import ProjectsClient from "@/app/projects/projects-client";

export const metadata: Metadata = {
  title: "Projects"
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
