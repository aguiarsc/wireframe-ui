import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Components',
  description:
    'Browse all 45 wireframe-ui components with live interactive previews, API references, and one-click shadcn CLI installation.',
  alternates: {
    canonical: '/components',
  },
}

export default function ComponentsLayout({ children }: { children: React.ReactNode }) {
  return children
}
