import type { Metadata, Viewport } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import './globals.css'
import './crag.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const sans = Manrope({ subsets: ['latin'], variable: '--font-sans' })
const display = Fraunces({
  subsets: ['latin'],
  style: 'italic',
  axes: ['opsz', 'SOFT', 'WONK'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'Restoring Hope Clinic | Student-Led Healthcare at 7Hills | Launching Fall 2025',
  description: 'Restoring Hope Clinic is a revolutionary nonprofit healthcare initiative launching Fall 2025 at 7Hills Homeless Center in Fayetteville, AR. Our student-led, physician-mentored model provides comprehensive medical, dental, and mental health services while addressing housing insecurity through integrated care.',
  keywords: [
    'homeless healthcare',
    'Fayetteville Arkansas',
    '7Hills Homeless Center',
    'student-led clinic',
    'medical student training',
    'volunteer medical students in NWA',
    'nonprofit clinic NWA',
    'Washington Regional Medical Center',
    'integrated healthcare',
    'transitional housing',
    'Northwest Arkansas',
    'free medical care',
    'physician mentored',
    'healthcare innovation',
    'community health',
    'medical education',
    'sustainable healthcare',
    'Fall 2025 launch'
  ],
  authors: [{ name: 'Restoring Hope Clinic' }],
  creator: 'Restoring Hope Clinic',
  publisher: 'Restoring Hope Clinic',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://restoringhopeclinic.org'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Restoring Hope Clinic | Student-Led Healthcare at 7Hills',
    description: 'Revolutionary nonprofit healthcare initiative launching Fall 2025 at 7Hills Homeless Center. Student-led, physician-mentored care addressing healthcare and housing together.',
    url: 'https://restoringhopeclinic.org',
    siteName: 'Restoring Hope Clinic',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'A traveler with a lantern on Hawksbill Crag, looking out over the Ozarks before sunrise',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Restoring Hope Clinic | Student-Led Healthcare at 7Hills',
    description: 'Revolutionary nonprofit healthcare launching Fall 2025 at 7Hills Homeless Center. Student-led, physician-mentored integrated care.',
    images: ['/og-image.jpg'],
    creator: '@RestoringHopeAR',
  },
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#16233a',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${display.variable} font-sans`}>
        <div className="min-h-screen bg-paper">
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
} 