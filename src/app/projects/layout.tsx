import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'AI and full-stack projects by Rishabh K. Sharma — enterprise CRM, cognitive search, AI agents, computer vision, and more.',
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
