'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

const WHATSAPP_NUMBER = '56954679270'
const WHATSAPP_MESSAGE =
  'Hola Raymond, vi el video de Nodepath para veterinarias y quiero reservar uno de los 2 cupos del piloto gratis de 15 días'
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

const RELIEF_CARDS = [
  {
    title: 'Adiós a las preguntas repetitivas',
    description:
      'Responde al instante valores de consultas, vacunas, baños, ubicación y horarios, pidiendo especie (perro/gato) y peso antes de agendar.',
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='#EC4899' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' />
        <path d='M8 10h8' />
        <path d='M8 14h5' />
      </svg>
    )
  },
  {
    title: 'Cero horas perdidas de noche o fines de semana',
    description:
      'Agenda directo en tu Google Calendar 24/7 para que el tutor no se vaya con la clínica que contestó primero.',
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='#EC4899' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
        <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
        <line x1='16' y1='2' x2='16' y2='6' />
        <line x1='8' y1='2' x2='8' y2='6' />
        <line x1='3' y1='10' x2='21' y2='10' />
        <path d='m9 16 2 2 4-4' />
      </svg>
    )
  },
  {
    title: 'Tu recepción libre de tareas repetitivas',
    description:
      'Mientras tu equipo atiende mascotas en mesón o asiste en consulta, Nodepath responde precios, entiende audios de WhatsApp y agenda horas. Si entra una urgencia médica, alerta al instante a tu equipo.',
    icon: (
      <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='#EC4899' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
        <path d='m9 12 2 2 4-4' />
      </svg>
    )
  }
]

const EXTRA_DIFFERENTIATORS = [
  {
    title: 'Entiende audios y verifica cada respuesta',
    description:
      'IA auditada antes de responder: entiende notas de voz, respeta tus valores y jamás inventa precios ni diagnostica.',
    accent: '#A78BFA',
    icon: (
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='#A78BFA' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z' />
        <path d='M19 10v2a7 7 0 0 1-14 0v-2' />
        <line x1='12' y1='19' x2='12' y2='22' />
      </svg>
    )
  },
  {
    title: 'Recordatorios 1 h antes y rescate de inasistencias (No-Show)',
    description:
      'Envía aviso automático antes de cada cita y, si un cliente falta, el asistente le escribe solo para reagendar.',
    accent: '#4ADE80',
    icon: (
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='#4ADE80' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' />
        <path d='M10.3 21a1.94 1.94 0 0 0 3.4 0' />
      </svg>
    )
  },
  {
    title: 'Verificado oficialmente por Google',
    description:
      'Integración oficial con Google Calendar sin alertas de seguridad y política estricta de privacidad: tus datos nunca se usan para entrenar IA.',
    accent: '#38BDF8',
    icon: (
      <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='#38BDF8' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
        <path d='m9 12 2 2 4-4' />
      </svg>
    )
  }
]

const ACTIVATION_STEPS = [
  {
    number: '1',
    tag: '5 minutos · Por WhatsApp',
    title: 'Nos pasas tus datos básicos',
    description: 'Horarios de atención, servicios y valores frecuentes de tu clínica.'
  },
  {
    number: '2',
    tag: 'Llave en mano',
    title: 'Lo dejamos listo por ti',
    description:
      'Configuramos tu cuenta en Nodepath y te mandamos una prueba para que valides cómo responde.'
  },
  {
    number: '3',
    tag: 'Mismo número',
    title: 'Escaneas el QR y listo',
    description:
      'Conectas tu WhatsApp actual (como WhatsApp Web) y el asistente empieza a atender y agendar.'
  }
]

const PILOT_BENEFITS = [
  'Sin tarjeta de crédito',
  'Configuración incluida en 15 min',
  'Usas tu mismo número de WhatsApp',
  'Soporte directo por WhatsApp'
]

const FAQS = [
  {
    q: '¿Tengo que cambiar mi número de WhatsApp?',
    a: 'No, usas el mismo número escaneando un código QR en segundos.'
  },
  {
    q: '¿Qué pasa si un cliente escribe por una urgencia?',
    a: 'El asistente jamás da diagnósticos médicos; detecta urgencias y alerta/deriva de inmediato al equipo.'
  },
  {
    q: '¿Puedo intervenir y responder yo manualmente cuando quiera?',
    a: 'Sí. Mantienes el control total de tu WhatsApp en todo momento: puedes pausar el asistente o tomar cualquier conversación manualmente con un clic desde tu celular o desde la plataforma.'
  },
  {
    q: '¿Qué pasa después de los 15 días?',
    a: 'Si te ahorra tiempo y agenda horas reales, puedes continuar con nuestra tarifa especial para Clínicas Fundadoras (desde $49.900/mes, sin contratos anuales y cancelas cuando quieras). Si no te sirve, lo desconectamos con un clic y no pagas nada.'
  }
]

const NodepathLogo = ({ size = 28 }) => (
  <span className='inline-flex items-center gap-2.5 select-none'>
    <svg width={size} height={size} viewBox='0 0 24 24' fill='none' aria-hidden='true'>
      <path d='M12 2L2 7L12 12L22 7L12 2Z' stroke='#8B5CF6' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M2 17L12 22L22 17' stroke='#A78BFA' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
      <path d='M2 12L12 17L22 12' stroke='#C4B5FD' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
    <span style={{ fontWeight: 800, fontSize: '1.35rem', letterSpacing: '-0.04em', color: '#FFFFFF' }}>
      nodepath
    </span>
  </span>
)

const CheckIcon = ({ color = '#22C55E', size = 16 }) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke={color} strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' className='shrink-0'>
    <polyline points='20 6 9 17 4 12' />
  </svg>
)

const WhatsAppIcon = ({ size = 19, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox='0 0 24 24' fill='none' stroke={color} strokeWidth='2.1' strokeLinecap='round' strokeLinejoin='round' className='shrink-0'>
    <path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' />
  </svg>
)

export default function VetLandingPage() {
  const searchParams = useSearchParams()
  const clinicaParam = (searchParams.get('clinica') || '').trim()

  const heroIframeRef = useRef(null)
  const modalIframeRef = useRef(null)

  const [heroSoundOn, setHeroSoundOn] = useState(true)
  const [audioBlocked, setAudioBlocked] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalSoundOn, setModalSoundOn] = useState(true)
  const [modalKey, setModalKey] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)

  const clinicaQuery = clinicaParam ? `&clinica=${encodeURIComponent(clinicaParam)}` : ''
  // Hero arranca automáticamente en loop con voz y sonido activos por defecto
  const heroIframeSrc = `/vet-promo/index.html?embed=1&ratio=16:9&sound=1${clinicaQuery}`
  // Modal reproduce desde 0:00 con voz y sonido activados
  const modalIframeSrc = `/vet-promo/index.html?embed=1&ratio=16:9&sound=1${clinicaQuery}`

  const toggleHeroSound = (e) => {
    e.stopPropagation()
    // Si el navegador bloqueó el autoplay con audio, el primer clic desbloquea y deja sonido activo
    if (audioBlocked) {
      setAudioBlocked(false)
      setHeroSoundOn(true)
      heroIframeRef.current?.contentWindow?.postMessage({ type: 'SET_SFX', enabled: true }, '*')
      return
    }
    const next = !heroSoundOn
    setHeroSoundOn(next)
    heroIframeRef.current?.contentWindow?.postMessage({ type: 'SET_SFX', enabled: next }, '*')
  }

  // Sincronizar estado real de audio con el iframe y desbloquear al primer gesto del usuario si el navegador bloqueó autoplay
  useEffect(() => {
    const onMessage = (event) => {
      if (event.data?.type === 'AUDIO_BLOCKED') {
        setAudioBlocked(true)
      } else if (event.data?.type === 'AUDIO_ACTIVE') {
        setAudioBlocked(false)
      }
    }
    const unlockOnFirstInteraction = () => {
      if (!modalOpen && heroSoundOn) {
        heroIframeRef.current?.contentWindow?.postMessage({ type: 'UNLOCK_AUDIO' }, '*')
      }
    }
    window.addEventListener('message', onMessage)
    window.addEventListener('pointerdown', unlockOnFirstInteraction, { passive: true })
    window.addEventListener('touchstart', unlockOnFirstInteraction, { passive: true })
    window.addEventListener('keydown', unlockOnFirstInteraction, { passive: true })
    return () => {
      window.removeEventListener('message', onMessage)
      window.removeEventListener('pointerdown', unlockOnFirstInteraction)
      window.removeEventListener('touchstart', unlockOnFirstInteraction)
      window.removeEventListener('keydown', unlockOnFirstInteraction)
    }
  }, [modalOpen, heroSoundOn])

  const openFullModal = (e) => {
    if (e) e.stopPropagation()
    // Pausar y silenciar el video de fondo para evitar doble audio
    heroIframeRef.current?.contentWindow?.postMessage({ type: 'SET_SFX', enabled: false }, '*')
    heroIframeRef.current?.contentWindow?.postMessage({ type: 'SET_PLAYING', playing: false }, '*')
    setHeroSoundOn(false)
    setModalSoundOn(true)
    setModalKey(k => k + 1)
    setModalOpen(true)
  }

  const closeFullModal = () => {
    setModalOpen(false)
    heroIframeRef.current?.contentWindow?.postMessage({ type: 'SET_PLAYING', playing: true }, '*')
  }

  const toggleModalSound = () => {
    const next = !modalSoundOn
    setModalSoundOn(next)
    modalIframeRef.current?.contentWindow?.postMessage({ type: 'SET_SFX', enabled: next }, '*')
  }

  const scrollToPilot = (e) => {
    e.preventDefault()
    const target = document.getElementById('piloto')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    if (!modalOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeFullModal()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [modalOpen])

  return (
    <div
      id='top'
      style={{
        minHeight: '100vh',
        backgroundColor: '#07070E',
        color: '#F8FAFC',
        fontFamily: 'var(--font-inter), Inter, system-ui, -apple-system, sans-serif',
        position: 'relative',
        overflowX: 'hidden',
        scrollBehavior: 'smooth'
      }}
    >
      {/* Brillos radiales suaves coherentes con nodepath.cl */}
      <div
        aria-hidden='true'
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          background:
            'radial-gradient(ellipse 65% 45% at 15% 10%, rgba(139, 92, 246, 0.14), transparent 65%), radial-gradient(ellipse 55% 40% at 88% 18%, rgba(236, 72, 153, 0.10), transparent 62%), radial-gradient(ellipse 50% 40% at 50% 85%, rgba(34, 197, 94, 0.07), transparent 65%)'
        }}
      />

      {/* Topbar estilo nodepath.cl */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          backgroundColor: 'rgba(7, 7, 14, 0.85)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4'>
          <a href='https://nodepath.cl' target='_blank' rel='noopener noreferrer' style={{ textDecoration: 'none' }} aria-label='Ir a nodepath.cl'>
            <NodepathLogo />
          </a>

          <nav className='hidden md:flex items-center gap-7 text-sm font-medium' style={{ color: '#CBD5E1' }}>
            <a href='#beneficios' className='hover:text-white transition-colors' style={{ color: 'inherit', textDecoration: 'none' }}>
              Beneficios
            </a>
            <a href='#como-funciona' className='hover:text-white transition-colors' style={{ color: 'inherit', textDecoration: 'none' }}>
              Cómo funciona
            </a>
            <a href='#piloto' className='hover:text-white transition-colors' style={{ color: 'inherit', textDecoration: 'none' }}>
              Piloto gratis
            </a>
            <a href='#faq' className='hover:text-white transition-colors' style={{ color: 'inherit', textDecoration: 'none' }}>
              Preguntas
            </a>
          </nav>

          <a
            href={WHATSAPP_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white px-4 sm:px-5 py-2.5 rounded-full transition-transform hover:-translate-y-0.5'
            style={{
              background: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 55%, #A855F7 100%)',
              boxShadow: '0 0 24px rgba(139, 92, 246, 0.55)',
              textDecoration: 'none'
            }}
          >
            <WhatsAppIcon size={16} />
            <span>Activar piloto gratis</span>
          </a>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* ================================================================
            BLOQUE 1: HERO 42% IZQUIERDA + 58% DERECHA (VIDEO PROTAGONISTA AUTOPLAY)
            ================================================================ */}
        <section className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-14 pb-16 sm:pb-24'>
          <div className='grid grid-cols-1 lg:grid-cols-[42fr_58fr] gap-8 lg:gap-10 items-center'>
            {/* Columna Izquierda (42%): Copy + CTA */}
            <div className='flex flex-col items-start'>
              {/* Etiqueta superior de escasez real */}
              <div
                className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-5 sm:whitespace-nowrap'
                style={{
                  backgroundColor: 'rgba(139, 92, 246, 0.14)',
                  border: '1px solid rgba(139, 92, 246, 0.42)',
                  color: '#E9D5FF'
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '999px',
                    backgroundColor: '#25D366',
                    boxShadow: '0 0 10px #25D366',
                    display: 'inline-block',
                    flexShrink: 0
                  }}
                />
                <span>Piloto gratuito · Solo 2 cupos esta semana</span>
              </div>

              {/* Titular principal */}
              <h1
                className='text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] mb-5'
                style={{ color: '#FFFFFF' }}
              >
                Atiende tu WhatsApp veterinario 24/7{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #A78BFA 0%, #EC4899 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  y agenda horas en automático
                </span>
              </h1>

              {/* Subtítulo con alto contraste */}
              <p
                className='text-base sm:text-lg leading-relaxed mb-7'
                style={{ color: '#CBD5E1' }}
              >
                Responde precios de consultas, vacunas y peluquería en segundos — incluso cuando estás en consulta o fuera de horario. Sin cambiar tu número.
              </p>

              {/* Botón principal destacado (smooth scroll a la oferta $0 / 15 días gratis) */}
              <div className='flex flex-col items-stretch sm:items-start gap-3.5 w-full sm:w-auto'>
                <a
                  href='#piloto'
                  onClick={scrollToPilot}
                  className='inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base sm:text-lg font-extrabold text-white transition-all hover:-translate-y-0.5'
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #D946EF 55%, #EC4899 100%)',
                    boxShadow: '0 14px 36px -8px rgba(236, 72, 153, 0.6), inset 0 1px 0 rgba(255,255,255,0.22)',
                    textDecoration: 'none'
                  }}
                >
                  <WhatsAppIcon size={21} />
                  <span>Activar piloto gratis (15 días)</span>
                </a>

                {/* Micro-texto de confianza */}
                <div className='flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-medium' style={{ color: '#CBD5E1' }}>
                  <span className='inline-flex items-center gap-1.5'>
                    <CheckIcon size={14} /> Sin tarjeta
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <CheckIcon size={14} /> Te lo configuramos gratis en 15 min
                  </span>
                  <span className='inline-flex items-center gap-1.5'>
                    <CheckIcon size={14} /> Conexión por QR
                  </span>
                </div>
              </div>
            </div>

            {/* Columna Derecha (58%): Video protagonista con autoplay, sin overlay oscuro */}
            <div className='w-full'>
              <div
                className='rounded-2xl p-2 sm:p-2.5'
                style={{
                  backgroundColor: '#10111A',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  boxShadow: '0 28px 70px -18px rgba(0, 0, 0, 0.85), 0 0 64px -24px rgba(139, 92, 246, 0.45)'
                }}
              >
                {/* Contenedor 16:9 limpio — autoplay inmediato + clic abre modal con sonido */}
                <div
                  onClick={openFullModal}
                  role='button'
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openFullModal(e) }}
                  aria-label='Ver video en pantalla grande con sonido'
                  className='relative w-full overflow-hidden rounded-xl cursor-pointer group'
                  style={{ aspectRatio: '16 / 9', minHeight: '215px', backgroundColor: '#070913' }}
                >
                  <iframe
                    ref={heroIframeRef}
                    src={heroIframeSrc}
                    title='Demo animada Nodepath para clínicas veterinarias'
                    className='absolute inset-0 w-full h-full border-0 pointer-events-none'
                    allow='autoplay'
                  />

                  {/* Controles flotantes discretos en la esquina superior derecha */}
                  <div
                    className='absolute top-3 right-3 z-20 flex items-center gap-2'
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type='button'
                      onClick={toggleHeroSound}
                      className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer transition-all hover:scale-105'
                      style={{
                        backgroundColor: heroSoundOn && !audioBlocked ? 'rgba(37, 211, 102, 0.25)' : 'rgba(7, 9, 19, 0.78)',
                        border: heroSoundOn && !audioBlocked ? '1px solid rgba(37, 211, 102, 0.65)' : '1px solid rgba(255, 255, 255, 0.22)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)'
                      }}
                    >
                      <span>{heroSoundOn && !audioBlocked ? '🔇 Silenciar' : '🔊 Activar sonido'}</span>
                    </button>

                    <button
                      type='button'
                      onClick={openFullModal}
                      className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer transition-all hover:scale-105'
                      style={{
                        backgroundColor: 'rgba(139, 92, 246, 0.34)',
                        border: '1px solid rgba(167, 139, 250, 0.6)',
                        backdropFilter: 'blur(12px)',
                        WebkitBackdropFilter: 'blur(12px)'
                      }}
                    >
                      <span>⛶ Ampliar</span>
                    </button>
                  </div>
                </div>

                {/* 3 sellos de confianza complementarios (sin duplicar los contadores del video) */}
                <div className='grid grid-cols-3 gap-2.5 mt-2.5'>
                  {[
                    { value: 'Entiende audios', label: 'de WhatsApp' },
                    { value: 'Google Verificado', label: 'Calendar oficial' },
                    { value: 'Rescate No-Show', label: 'reagenda faltas' }
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className='rounded-xl py-2.5 px-2 text-center'
                      style={{
                        backgroundColor: 'rgba(16, 185, 129, 0.10)',
                        border: '1px solid rgba(34, 197, 94, 0.28)'
                      }}
                    >
                      <div className='text-xs sm:text-sm font-extrabold leading-tight' style={{ color: '#4ADE80' }}>
                        {stat.value}
                      </div>
                      <div className='text-[11px] sm:text-xs font-semibold mt-0.5' style={{ color: '#CBD5E1' }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            BLOQUE 2: 3 TARJETAS DE ALIVIO INMEDIATO
            ================================================================ */}
        <section id='beneficios' className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24'>
          <div className='text-center max-w-3xl mx-auto mb-12 sm:mb-14'>
            <span
              className='inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4'
              style={{
                backgroundColor: 'rgba(139, 92, 246, 0.12)',
                border: '1px solid rgba(139, 92, 246, 0.35)',
                color: '#DDD6FE'
              }}
            >
              Alivio inmediato para tu clínica
            </span>
            <h2
              className='text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight'
              style={{
                background: 'linear-gradient(135deg, #F472B6 0%, #EC4899 50%, #C084FC 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Pensado para el dueño y para recepción
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            {RELIEF_CARDS.map((card, idx) => (
              <div
                key={idx}
                className='rounded-2xl p-7 flex flex-col gap-4 transition-all hover:-translate-y-1'
                style={{
                  backgroundColor: '#10111A',
                  border: '1px solid rgba(255, 255, 255, 0.09)',
                  boxShadow: '0 18px 44px -18px rgba(0, 0, 0, 0.7)'
                }}
              >
                <div
                  className='w-12 h-12 rounded-xl flex items-center justify-center'
                  style={{
                    backgroundColor: 'rgba(236, 72, 153, 0.12)',
                    border: '1px solid rgba(236, 72, 153, 0.28)'
                  }}
                >
                  {card.icon}
                </div>
                <h3 className='text-lg sm:text-xl font-bold text-white leading-snug'>
                  {card.title}
                </h3>
                <p className='text-sm sm:text-[15px] leading-relaxed' style={{ color: '#CBD5E1' }}>
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          {/* Fila compacta de diferenciadores técnicos y de confianza ya construidos */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-6'>
            {EXTRA_DIFFERENTIATORS.map((item, idx) => (
              <div
                key={idx}
                className='rounded-2xl p-6 flex items-start gap-4'
                style={{
                  backgroundColor: 'rgba(16, 17, 26, 0.86)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div
                  className='w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5'
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${item.accent}44`
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className='text-base font-bold text-white leading-snug mb-1.5'>
                    {item.title}
                  </h3>
                  <p className='text-xs sm:text-sm leading-relaxed' style={{ color: '#CBD5E1' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            BLOQUE 3: CÓMO SE ACTIVA EN 3 PASOS
            ================================================================ */}
        <section id='como-funciona' className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24'>
          <div className='text-center max-w-2xl mx-auto mb-12 sm:mb-16'>
            <span
              className='inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4'
              style={{
                backgroundColor: 'rgba(34, 197, 94, 0.10)',
                border: '1px solid rgba(34, 197, 94, 0.32)',
                color: '#86EFAC'
              }}
            >
              Activación guiada · Cero fricción
            </span>
            <h2 className='text-2xl sm:text-4xl font-extrabold tracking-tight text-white'>
              Cómo se activa en{' '}
              <span style={{ color: '#22C55E' }}>3 simples pasos</span>
            </h2>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 relative'>
            {ACTIVATION_STEPS.map((step, idx) => (
              <div
                key={idx}
                className='rounded-2xl p-7 flex flex-col gap-4 relative'
                style={{
                  backgroundColor: '#10111A',
                  border: '1px solid rgba(255, 255, 255, 0.09)'
                }}
              >
                <div className='flex items-center justify-between gap-3'>
                  <span
                    className='w-10 h-10 rounded-full flex items-center justify-center text-base font-extrabold'
                    style={{
                      backgroundColor: 'rgba(34, 197, 94, 0.14)',
                      border: '1.5px solid #22C55E',
                      color: '#4ADE80',
                      boxShadow: '0 0 18px rgba(34, 197, 94, 0.25)'
                    }}
                  >
                    {step.number}
                  </span>
                  <span
                    className='text-xs font-semibold px-3 py-1 rounded-full'
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      color: '#CBD5E1'
                    }}
                  >
                    {step.tag}
                  </span>
                </div>

                <h3 className='text-lg sm:text-xl font-bold text-white leading-snug'>
                  {step.title}
                </h3>
                <p className='text-sm sm:text-[15px] leading-relaxed' style={{ color: '#CBD5E1' }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Fila compacta de diferenciadores técnicos y de confianza ya construidos */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 mt-6'>
            {EXTRA_DIFFERENTIATORS.map((item, idx) => (
              <div
                key={idx}
                className='rounded-2xl p-6 flex items-start gap-4'
                style={{
                  backgroundColor: 'rgba(16, 17, 26, 0.86)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div
                  className='w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5'
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: `1px solid ${item.accent}44`
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className='text-base font-bold text-white leading-snug mb-1.5'>
                    {item.title}
                  </h3>
                  <p className='text-xs sm:text-sm leading-relaxed' style={{ color: '#CBD5E1' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
            BLOQUE 4: CAJA DE OFERTA ($0 / 15 DÍAS) + GRILLA SIMÉTRICA 2x2 + DOBLE SALIDA
            ================================================================ */}
        <section id='piloto' className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24'>
          <div
            className='relative rounded-3xl p-7 sm:p-12 text-center'
            style={{
              background: 'linear-gradient(180deg, rgba(139, 92, 246, 0.12) 0%, #10111A 42%)',
              border: '1.5px solid rgba(139, 92, 246, 0.55)',
              boxShadow: '0 30px 90px -22px rgba(139, 92, 246, 0.42)'
            }}
          >
            {/* Etiqueta flotante superior */}
            <div className='flex justify-center -mt-11 sm:-mt-16 mb-6'>
              <span
                className='px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider'
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#07070E',
                  boxShadow: '0 8px 24px rgba(139, 92, 246, 0.45)'
                }}
              >
                Piloto gratuito · Solo 2 cupos esta semana
              </span>
            </div>

            <h2 className='text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-3'>
              Prueba Nodepath en tu clínica sin riesgo
            </h2>
            <p className='text-sm sm:text-base max-w-xl mx-auto mb-7' style={{ color: '#CBD5E1' }}>
              Nosotros dejamos tu asistente listo y conectado para que valides horas agendadas reales antes de decidir.
            </p>

            {/* Precio $0 destacado */}
            <div className='flex items-baseline justify-center gap-2 mb-7'>
              <span className='text-5xl sm:text-6xl font-extrabold text-white tracking-tight'>$0</span>
              <span className='text-base sm:text-lg font-semibold' style={{ color: '#A78BFA' }}>
                / 15 días gratis
              </span>
            </div>

            {/* Grilla simétrica 2x2 sin redundancias */}
            <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto mb-9 text-left'>
              {PILOT_BENEFITS.map((item, idx) => (
                <div
                  key={idx}
                  className='flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold'
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.045)',
                    border: '1px solid rgba(255, 255, 255, 0.10)',
                    color: '#E2E8F0'
                  }}
                >
                  <CheckIcon size={16} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Dos botones destacados con colores distintos */}
            <div className='flex flex-col items-center gap-3.5 max-w-xl mx-auto'>
              <a
                href={WHATSAPP_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='w-full inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl text-base sm:text-lg font-extrabold transition-all hover:-translate-y-0.5'
                style={{
                  background: 'linear-gradient(135deg, #25D366 0%, #10B981 100%)',
                  color: '#041311',
                  boxShadow: '0 16px 40px -8px rgba(37, 211, 102, 0.55)',
                  textDecoration: 'none'
                }}
              >
                <WhatsAppIcon size={22} color='#041311' />
                <span>Quiero que me ayuden a configurar e iniciar gratis</span>
              </a>

              <Link
                href='/?nicho=vet'
                className='w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-extrabold text-white transition-all hover:-translate-y-0.5'
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #D946EF 55%, #EC4899 100%)',
                  boxShadow: '0 14px 36px -8px rgba(217, 70, 239, 0.55), inset 0 1px 0 rgba(255,255,255,0.2)',
                  textDecoration: 'none'
                }}
              >
                <span>Prefiero crear mi cuenta e ingresar a la plataforma primero</span>
                <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' className='shrink-0'>
                  <line x1='5' y1='12' x2='19' y2='12' />
                  <polyline points='12 5 19 12 12 19' />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================================
            BLOQUE 5: 4 PREGUNTAS FRECUENTES RÁPIDAS
            ================================================================ */}
        <section id='faq' className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pb-24'>
          <div className='text-center mb-10'>
            <span
              className='inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4'
              style={{
                backgroundColor: 'rgba(139, 92, 246, 0.12)',
                border: '1px solid rgba(139, 92, 246, 0.35)',
                color: '#DDD6FE'
              }}
            >
              Preguntas frecuentes
            </span>
            <h2 className='text-2xl sm:text-3xl font-extrabold text-white'>
              Resuelve tus dudas en 30 segundos
            </h2>
          </div>

          <div className='flex flex-col gap-3.5'>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={idx}
                  className='rounded-2xl overflow-hidden transition-colors'
                  style={{
                    backgroundColor: '#10111A',
                    border: isOpen
                      ? '1px solid rgba(139, 92, 246, 0.55)'
                      : '1px solid rgba(255, 255, 255, 0.09)'
                  }}
                >
                  <button
                    type='button'
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className='w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer border-0 bg-transparent'
                  >
                    <span className='text-base sm:text-lg font-bold text-white'>
                      {item.q}
                    </span>
                    <span
                      className='w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-lg font-bold transition-transform'
                      style={{
                        backgroundColor: 'rgba(139, 92, 246, 0.16)',
                        color: '#C4B5FD',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)'
                      }}
                    >
                      +
                    </span>
                  </button>
                  {isOpen && (
                    <div className='px-6 pb-5 text-sm sm:text-base leading-relaxed' style={{ color: '#CBD5E1' }}>
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </main>

      {/* Footer con padding de seguridad para no chocar con el botón flotante de WhatsApp */}
      <footer
        style={{
          position: 'relative',
          zIndex: 1,
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundColor: 'rgba(7, 7, 14, 0.92)'
        }}
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 md:pb-12 pr-6 md:pr-24 flex flex-col sm:flex-row items-center justify-between gap-4'>
          <div className='flex items-center gap-3'>
            <a href='https://nodepath.cl' target='_blank' rel='noopener noreferrer' style={{ textDecoration: 'none' }} aria-label='Ir a nodepath.cl'>
              <NodepathLogo size={22} />
            </a>
            <span className='text-xs sm:text-sm' style={{ color: '#CBD5E1' }}>
              · Asistentes IA para Clínicas Veterinarias
            </span>
          </div>

          <div className='flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm' style={{ color: '#CBD5E1' }}>
            <Link href='/privacy' style={{ color: 'inherit', textDecoration: 'none' }} className='hover:text-white'>
              Privacidad
            </Link>
            <Link href='/terms' style={{ color: 'inherit', textDecoration: 'none' }} className='hover:text-white'>
              Términos
            </Link>
            <Link href='/?nicho=vet' style={{ color: 'inherit', textDecoration: 'none' }} className='hover:text-white'>
              Iniciar sesión
            </Link>
          </div>
        </div>
      </footer>

      {/* ================================================================
          MODAL LIMPIO A PANTALLA CASI COMPLETA (VIDEO DESDE 0:00 CON SONIDO)
          ================================================================ */}
      {modalOpen && (
        <div
          role='dialog'
          aria-modal='true'
          aria-label='Video demostrativo Nodepath en pantalla grande'
          onClick={closeFullModal}
          className='fixed inset-0 flex items-center justify-center p-3 sm:p-6'
          style={{
            zIndex: 10000,
            backgroundColor: 'rgba(4, 5, 11, 0.88)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className='w-full rounded-2xl overflow-hidden flex flex-col'
            style={{
              maxWidth: 'min(1120px, calc((100vh - 108px) * 16 / 9))',
              maxHeight: 'calc(100vh - 28px)',
              backgroundColor: '#0B0D18',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              boxShadow: '0 32px 90px rgba(0, 0, 0, 0.85), 0 0 80px -20px rgba(139, 92, 246, 0.45)'
            }}
          >
            {/* Cabecera del modal */}
            <div
              className='flex items-center justify-between gap-3 px-4 sm:px-5 py-3'
              style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.10)' }}
            >
              <div className='flex items-center gap-2.5'>
                <NodepathLogo size={20} />
                <span className='hidden sm:inline text-xs font-semibold' style={{ color: '#CBD5E1' }}>
                  Demo para Clínicas Veterinarias (34 seg)
                </span>
              </div>

              <div className='flex items-center gap-2'>
                <button
                  type='button'
                  onClick={toggleModalSound}
                  className='px-3 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer'
                  style={{
                    backgroundColor: modalSoundOn ? 'rgba(37, 211, 102, 0.22)' : 'rgba(255, 255, 255, 0.08)',
                    border: modalSoundOn ? '1px solid rgba(37, 211, 102, 0.6)' : '1px solid rgba(255, 255, 255, 0.16)'
                  }}
                >
                  {modalSoundOn ? '🔇 Silenciar' : '🔊 Activar sonido'}
                </button>
                <button
                  type='button'
                  onClick={() => modalIframeRef.current?.contentWindow?.postMessage({ type: 'RESTART' }, '*')}
                  className='px-3 py-1.5 rounded-full text-xs font-bold text-white cursor-pointer'
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.16)'
                  }}
                >
                  ↺ Reiniciar
                </button>
                <button
                  type='button'
                  onClick={closeFullModal}
                  aria-label='Cerrar video'
                  className='w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold text-white cursor-pointer'
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.10)',
                    border: '1px solid rgba(255, 255, 255, 0.18)'
                  }}
                >
                  ×
                </button>
              </div>
            </div>

            {/* Video 16:9 grande */}
            <div className='relative w-full' style={{ aspectRatio: '16 / 9', backgroundColor: '#070913' }}>
              <iframe
                key={modalKey}
                ref={modalIframeRef}
                src={modalIframeSrc}
                title='Demo animada Nodepath en pantalla grande'
                className='absolute inset-0 w-full h-full border-0'
                allow='autoplay'
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
