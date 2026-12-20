import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles by Rishabh K. Sharma on building AI systems in production — coming soon.',
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
