import type { Metadata } from 'next';
import { getProjectBySlug } from '@/lib/projects-data';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: { absolute: 'Project not found | Rishabh K. Sharma' } };
  return {
    // Set in full: the plain 'Projects' title in ../layout.tsx stops the root title template from reaching this segment.
    title: { absolute: `${project.name} | Rishabh K. Sharma` },
    description: project.description,
  };
}

export default function ProjectDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
