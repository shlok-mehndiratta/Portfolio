import type { Metadata } from 'next'
import Script from 'next/script'
import { spaceGrotesk, inter, jetbrainsMono } from './fonts'
import ScrollProgress from '@/components/ui/ScrollProgress'
import ScrollToTop from '@/components/ui/ScrollToTop'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://shlok-mehndiratta.com'),

  title: {
    default: 'Shlok Mehndiratta | EECS Researcher & Developer',
    template: '%s | Shlok Mehndiratta',
  },

  description: 'Portfolio of Shlok Mehndiratta - EECS undergraduate researcher at IISER Bhopal working at the intersection of robotics, control theory, and machine learning for autonomous systems. Specializing in vision-based navigation, MPC, and sensor fusion.',

  keywords: [
    'Shlok Mehndiratta',
    'EECS Researcher',
    'Robotics',
    'Autonomous Systems',
    'Control Theory',
    'Machine Learning',
    'Computer Vision',
    'Model Predictive Control',
    'Sensor Fusion',
    'IISER Bhopal',
    'UAV Navigation',
    'Extended Kalman Filter',
    'ROS2',
  ],

  authors: [{ name: 'Shlok Mehndiratta', url: 'https://shlok-mehndiratta.com' }],
  creator: 'Shlok Mehndiratta',
  publisher: 'Shlok Mehndiratta',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shlok-mehndiratta.com',
    siteName: 'Shlok Mehndiratta Portfolio',
    title: 'Shlok Mehndiratta | EECS Researcher & Developer',
    description: 'EECS undergraduate researcher working on autonomous systems, robotics, and control theory at IISER Bhopal.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shlok Mehndiratta - EECS Researcher',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    site: '@ShlokMehndiratt',
    creator: '@ShlokMehndiratt',
    title: 'Shlok Mehndiratta | EECS Researcher & Developer',
    description: 'EECS undergraduate researcher working on autonomous systems, robotics, and control theory.',
    images: ['/og-image.jpg'],
  },

  alternates: {
    canonical: 'https://shlok-mehndiratta.com',
  },

  other: {
    'revisit-after': '7 days',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Structured Data - Person Schema */}
        <Script
          id="structured-data-person"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Shlok Mehndiratta',
              url: 'https://shlok-mehndiratta.com',
              image: 'https://shlok-mehndiratta.com/profile.jpg',
              jobTitle: 'EECS Undergraduate Researcher',
              worksFor: {
                '@type': 'Organization',
                name: 'Indian Institute of Science Education and Research Bhopal',
              },
              alumniOf: {
                '@type': 'Organization',
                name: 'Indian Institute of Science Education and Research Bhopal',
              },
              description: 'EECS undergraduate researcher working at the intersection of robotics, control theory, and machine learning for autonomous systems.',
              email: 'shlokm23@iiserb.ac.in',
              sameAs: [
                'https://github.com/shlok-mehndiratta',
                'https://linkedin.com/in/shlok-mehndiratta',
                'https://x.com/ShlokMehndiratt',
              ],
              knowsAbout: [
                'Robotics',
                'Autonomous Systems',
                'Control Theory',
                'Machine Learning',
                'Computer Vision',
                'Model Predictive Control',
                'Sensor Fusion',
              ],
            }),
          }}
        />
        <link rel="manifest" href="/manifest.json" />
      </head>

      <body className="font-body">
        <ScrollProgress />
        {children}
        <ScrollToTop />
      </body>
    </html>
  )
}
