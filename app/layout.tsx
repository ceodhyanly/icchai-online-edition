import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', weight: ['400', '500', '600', '700', '800'] })

const DESCRIPTION = 'ICCH-AI 2027: Contemplative AI, Staying Human in an AI World. The 2nd International Conference on Contemplative HealthTech and AI, online. AI researchers, contemplative scientists, practitioners and technology innovators exploring AI for contemplation, contemplation for AI, contemplative tech and innovation, and staying human with AI.'

export const metadata: Metadata = {
  metadataBase: new URL('https://icchai.com'),
  icons: {
    icon: '/images/emoticonimg.png',
    shortcut: '/images/emoticonimg.png',
    apple: '/images/emoticonimg.png',
  },
  title: {
    default: 'ICCH-AI 2027 | Contemplative AI: Staying Human in an AI World',
    template: '%s | ICCH-AI',
  },
  description: DESCRIPTION,
  keywords: [
    'contemplative AI', 'ICCH-AI 2027', 'contemplative technology', 'staying human in an AI world',
    'AI meditation', 'AI mindfulness', 'AI anxiety', 'contemplative healthtech', 'biofeedback wearables',
    'contemplative neuroscience', 'digital therapeutics', 'Indian Knowledge Systems', 'online conference',
  ],
  authors: [{ name: 'Satyam Tiwari', url: 'https://www.dhyanly.com' }],
  creator: 'YogaXBiofeedback Pvt Ltd (Dhyanly)',
  publisher: 'ICCH-AI',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    title: 'ICCH-AI 2027 | Contemplative AI: Staying Human in an AI World',
    description: 'The 2nd International Conference on Contemplative HealthTech and AI. Online. Call for Proposals and registration open February 2027.',
    type: 'website',
    url: 'https://icchai.com',
    siteName: 'ICCH-AI',
    images: [{ url: '/images/og-image.svg', width: 1200, height: 630, alt: 'ICCH-AI 2027: Contemplative AI' }],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ICCH-AI 2027 | Contemplative AI: Staying Human in an AI World',
    description: 'The 2nd International Conference on Contemplative HealthTech and AI. Online. Call for Proposals opens February 2027.',
    images: ['/images/og-image.svg'],
  },
  alternates: {
    canonical: '/',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://icchai.com/#organizer',
      name: 'ICCH-AI: International Conference on Contemplative HealthTech and AI',
      url: 'https://icchai.com',
      logo: 'https://icchai.com/images/emoticonimg.png',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'ceodhyanly@gmail.com',
        contactType: 'Conference Enquiries',
      },
      sameAs: [
        'https://www.linkedin.com/company/icchai/',
        'https://www.instagram.com/icch_ai/',
        'https://www.youtube.com/@Dhyanly',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://icchai.com/#website',
      url: 'https://icchai.com',
      name: 'ICCH-AI',
      description: DESCRIPTION,
      publisher: { '@id': 'https://icchai.com/#organizer' },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased" style={{ background: 'var(--background)', color: 'var(--foreground)' }}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
