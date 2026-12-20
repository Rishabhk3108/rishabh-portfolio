import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Certifications',
  description: 'Certifications earned by Rishabh K. Sharma across AI/ML, cloud, and data.',
};

export default function CertificationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
