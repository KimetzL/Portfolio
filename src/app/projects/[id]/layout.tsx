import type { Metadata } from "next";
import { getProjectById } from "@/data/projects";

type Props = {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(Number(id), "es");

  if (!project) {
    return {
      title: "Proyecto no encontrado | Kimetz Loroño",
    };
  }

  const imageUrl = project.imageWide || project.image;

  return {
    title: `${project.title} | Kimetz Loroño`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Kimetz Loroño`,
      description: project.description,
      type: "article",
      url: `https://kimetz-portfolio.vercel.app/projects/${project.id}`,
      images: [
        {
          url: imageUrl,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Kimetz Loroño`,
      description: project.description,
      images: [imageUrl],
    },
  };
}

export default function ProjectLayout({ children }: Props) {
  return children;
}
