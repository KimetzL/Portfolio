import { projectsEs } from "@/data/projects";
import { ProjectDetailClient } from "@/components/project-detail-client";

export function generateStaticParams() {
  return projectsEs.map((project) => ({
    id: String(project.id),
  }));
}

export default function ProjectPage() {
  return <ProjectDetailClient />;
}
