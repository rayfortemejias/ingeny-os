import { Suspense } from 'react'
import VetLandingPage from '@/views/vet/VetLandingPage'

export const metadata = {
  title: 'Nodepath para Clínicas Veterinarias — Atiende tu WhatsApp 24/7 y Agenda Horas',
  description:
    'Responde precios de consultas, vacunas y peluquería en segundos y agenda directo en tu Google Calendar 24/7. Piloto gratuito de 15 días sin cambiar tu número de WhatsApp.'
}

export default function VetPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#07070E' }} />}>
      <VetLandingPage />
    </Suspense>
  )
}
