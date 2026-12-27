// Third-party Imports
import 'react-perfect-scrollbar/dist/css/styles.css'

// Style Imports
import '@/app/globals.css'

// Generated Icon CSS Imports
import '@assets/iconify-icons/generated-icons.css'

import { Inter, Outfit } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap'
})

import GlobalParticles from '@components/GlobalParticles'
import { NextAuthProvider } from '@/components/NextAuthProvider'
import FloatingWhatsAppWidget from '@/components/FloatingWhatsAppWidget'
import { Analytics } from '@vercel/analytics/next'

export const metadata = {
  title: 'Nodepath - Cognitive OS Demo',
  description:
    'Ecosistema Operativo B2B impulsado por Inteligencia Artificial.'
}

const RootLayout = ({ children }) => {
  // Vars
  const direction = 'ltr'

  return (
    <html id='__next' dir={direction}>
      <body className={`${inter.variable} ${outfit.variable} flex is-full min-bs-full flex-auto flex-col font-inter`}>
        <NextAuthProvider>
          <GlobalParticles />
          <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', flexGrow: 1, flexDirection: 'column' }}>
            {children}
          </div>
          {/* Floating WhatsApp Button (contraíble automáticamente para no tapar contenido/footer) */}
          <FloatingWhatsAppWidget />
        </NextAuthProvider>
        <Analytics />
      </body>
    </html>
  )
}

export default RootLayout
