'use client'

import { useState, useEffect } from 'react'
import { signIn } from 'next-auth/react'
import { Turnstile } from '@marsidev/react-turnstile'

import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import Fade from '@mui/material/Fade'

import Logo from '@components/layout/shared/Logo'

const LoginScreen = () => {
  const [email, setEmail] = useState('')
  const [isEmailSent, setIsEmailSent] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isVetMode, setIsVetMode] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const urlNicho = (new URLSearchParams(window.location.search).get('nicho') || '').toLowerCase().trim()
    if (urlNicho === 'vet' || urlNicho === 'veterinaria') {
      localStorage.setItem('nodepath_nicho', 'vet')
      setIsVetMode(true)
    } else if (urlNicho) {
      localStorage.removeItem('nodepath_nicho')
      setIsVetMode(false)
    } else {
      setIsVetMode(localStorage.getItem('nodepath_nicho') === 'vet')
    }
  }, [])

  const vetWhatsAppUrl =
    'https://wa.me/56954679270?text=' +
    encodeURIComponent(
      'Hola Raymond, quiero ayuda para configurar gratis mi asistente de WhatsApp para mi clínica veterinaria en 15 min'
    )

  const handleLoginSubmit = async (e) => {
    e.preventDefault()

    if (!turnstileToken) {
      setError('Por favor completa la verificación de seguridad')
      return
    }

    if (!email) {
      setError('Por favor, ingresa tu correo corporativo.')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/magic-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email,
          cf_token: turnstileToken
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Error de autenticación')
      }

      setIsEmailSent(true)
    } catch (err) {
      setError(err.message || 'Hubo un error al procesar tu solicitud.')
      setIsLoading(false)
    }
  }

  const platformHighlights = [
    {
      title: 'Agente SDR con IA en WhatsApp 24/7',
      desc: 'Responde en segundos, resuelve dudas y califica leads (BANT) automáticamente.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' />
        </svg>
      )
    },
    {
      title: 'Agendamiento directo en Google Calendar',
      desc: 'Verifica horarios reales y agenda reuniones con enlace de Google Meet sin intervención manual.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
          <line x1='16' y1='2' x2='16' y2='6' />
          <line x1='8' y1='2' x2='8' y2='6' />
          <line x1='3' y1='10' x2='21' y2='10' />
          <path d='m9 16 2 2 4-4' />
        </svg>
      )
    },
    {
      title: 'Dashboard y gestión comercial en tiempo real',
      desc: 'Supervisa chats en vivo, asigna ejecutivos (KAM) y haz seguimiento de cada oportunidad.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M3 3v18h18' />
          <path d='m19 9-5 5-4-4-3 3' />
        </svg>
      )
    },
    {
      title: 'Entrenamiento guiado con tu negocio',
      desc: 'Conecta tu sitio web y documentos para que el agente hable exactamente como tu empresa.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z' />
        </svg>
      )
    }
  ]

  const vetHighlights = [
    {
      title: 'Atención por WhatsApp 24/7 (texto y audios)',
      desc: 'Responde consultas frecuentes, valores y disponibilidad en segundos.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' />
        </svg>
      )
    },
    {
      title: 'Agenda real en Google Calendar (App verificada por Google)',
      desc: 'Consulta horarios reales y agenda horas automáticamente sin alertas de seguridad.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <rect x='3' y='4' width='18' height='18' rx='2' ry='2' />
          <line x1='16' y1='2' x2='16' y2='6' />
          <line x1='8' y1='2' x2='8' y2='6' />
          <line x1='3' y1='10' x2='21' y2='10' />
          <path d='m9 16 2 2 4-4' />
        </svg>
      )
    },
    {
      title: 'Recordatorios 1 h antes y rescate automático de inasistencias',
      desc: 'Avisa al cliente antes de su cita y le escribe para reagendar si falta.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9' />
          <path d='M10.3 21a1.94 1.94 0 0 0 3.4 0' />
        </svg>
      )
    },
    {
      title: 'Escudo anti-errores y derivación inmediata de urgencias',
      desc: 'Audita cada respuesta, nunca diagnostica y alerta a tu equipo ante urgencias.',
      icon: (
        <svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round'>
          <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
          <path d='m9 12 2 2 4-4' />
        </svg>
      )
    }
  ]

  const activeHighlights = isVetMode ? vetHighlights : platformHighlights

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: { xs: 2, sm: 4, md: 6 },
        py: { xs: 4, md: 6 },
        backgroundColor: 'transparent' // Se apoyará en el fondo animado global
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: 1120,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.12fr 0.88fr' },
          gap: { xs: 4, md: 6 },
          alignItems: { xs: 'stretch', md: 'start' },
          zIndex: 10
        }}
      >
        {/* SECCIÓN IZQUIERDA: Propuesta comercial y explicaciones (inspirada en Spoki + nodepath.cl) */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: { xs: 2.25, md: 2.75 },
            pr: { md: 2 },
            pt: { md: 0.5 }
          }}
        >
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', pl: 0.5, '& > *': { transformOrigin: 'left center' } }}>
            <Logo scale={1.4} hideText={true} />
          </Box>

          {/* Titular y subtítulo comercial */}
          <Box>
            <Typography
              variant='h4'
              sx={{
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                fontSize: { xs: '1.4rem', sm: '1.7rem', md: '1.9rem' },
                color: 'text.primary',
                mb: 1.25
              }}
            >
              {isVetMode
                ? 'Activa tu Asistente de WhatsApp para tu Clínica Veterinaria.'
                : 'Convierte WhatsApp en tu motor de ventas B2B con Inteligencia Artificial.'}
            </Typography>
            <Typography
              variant='body1'
              sx={{
                color: 'text.secondary',
                lineHeight: 1.55,
                fontSize: { xs: '0.92rem', md: '0.98rem' }
              }}
            >
              {isVetMode
                ? 'Responde consultas, audios y precios al instante y agenda horas directo en Google Calendar sin cambiar tu número.'
                : 'Automatiza la prospección, calificación de clientes y agendamiento comercial sin perder ningún lead por demoras en responder.'}
            </Typography>
          </Box>

          {/* Lista de beneficios con íconos */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mt: 3.5 }}>
            <Typography
              variant='subtitle1'
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                fontSize: '0.98rem'
              }}
            >
              {isVetMode ? '¿Qué incluye tu asistente veterinario?' : '¿Qué incluye tu plataforma Nodepath?'}
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {activeHighlights.map((item, idx) => (
                <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <Box
                    sx={{
                      mt: '2px',
                      width: 30,
                      height: 30,
                      minWidth: 30,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(6, 182, 212, 0.16))',
                      border: '1px solid rgba(16, 185, 129, 0.45)',
                      color: '#34D399',
                      boxShadow: '0 0 14px rgba(16, 185, 129, 0.18)'
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Box>
                    <Typography variant='body2' sx={{ fontWeight: 600, color: 'text.primary', lineHeight: 1.35 }}>
                      {item.title}
                    </Typography>
                    <Typography variant='caption' sx={{ color: 'text.secondary', display: 'block', mt: 0.25, lineHeight: 1.45 }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Botón CTA destacado estilo nodepath.cl (oculto en modo ?nicho=vet para evitar fugas) + subtítulo debajo */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: { xs: 'stretch', sm: 'flex-start' },
              gap: 1.25,
              pt: 0.5
            }}
          >
            {!isVetMode && (
              <Button
                component='a'
                href='https://nodepath.cl'
                target='_blank'
                rel='noopener noreferrer'
                variant='contained'
                sx={{
                  borderRadius: '8px !important',
                  px: 3.5,
                  py: 1.45,
                  textTransform: 'none',
                  fontWeight: 700,
                  fontSize: '0.98rem',
                  letterSpacing: '-0.01em',
                  color: '#FFFFFF',
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #D946EF 52%, #EC4899 100%)',
                  boxShadow: '0 12px 32px -6px rgba(217, 70, 239, 0.55), 0 0 0 1px rgba(255,255,255,0.16) inset',
                  transition: 'all 0.22s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #9333EA 0%, #E879F9 52%, #F43F5E 100%)',
                    boxShadow: '0 16px 38px -6px rgba(236, 72, 153, 0.68), 0 0 0 1px rgba(255,255,255,0.24) inset',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                <svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.2' strokeLinecap='round' strokeLinejoin='round' style={{ marginRight: '9px' }}>
                  <circle cx='12' cy='12' r='10' />
                  <line x1='2' y1='12' x2='22' y2='12' />
                  <path d='M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' />
                </svg>
                Conocer más en nodepath.cl
                <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round' style={{ marginLeft: '8px' }}>
                  <line x1='7' y1='17' x2='17' y2='7' />
                  <polyline points='7 7 17 7 17 17' />
                </svg>
              </Button>
            )}

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: { xs: 'center', sm: 'flex-start' },
                flexWrap: 'wrap',
                gap: 2,
                pl: { sm: 0.5 }
              }}
            >
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#34D399' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round'>
                  <polyline points='20 6 9 17 4 12' />
                </svg>
                <Typography variant='caption' sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                  Sin tarjeta de crédito
                </Typography>
              </Box>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#34D399' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round'>
                  <polyline points='20 6 9 17 4 12' />
                </svg>
                <Typography variant='caption' sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                  Acceso seguro en 1 clic
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* SECCIÓN DERECHA: Formulario de Login / Registro */}
        <Paper
          elevation={24}
          sx={{
            width: '100%',
            maxWidth: { xs: '100%', md: 440 },
            mx: 'auto',
            borderRadius: 3,
            padding: { xs: '24px 20px', sm: '30px 32px' },
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            zIndex: 10
          }}
        >
          {!isEmailSent ? (
            <Fade in={!isEmailSent}>
              <div className='flex flex-col gap-4'>
                <div className='text-center mbe-1'>
                  <Typography
                    variant='h5'
                    sx={{
                      fontWeight: 800,
                      letterSpacing: '-0.025em',
                      lineHeight: 1.2,
                      fontSize: { xs: '1.4rem', sm: '1.6rem' },
                      color: '#FFFFFF'
                    }}
                  >
                    Un ecosistema centrado{' '}
                    <Box
                      component='span'
                      sx={{
                        background: 'linear-gradient(135deg, #A78BFA 0%, #E879F9 50%, #F472B6 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        display: 'inline-block'
                      }}
                    >
                      en tu operación
                    </Box>
                  </Typography>

                  <Box
                    sx={{
                      width: 56,
                      height: 3,
                      borderRadius: 999,
                      mx: 'auto',
                      mt: 1.5,
                      background: 'linear-gradient(90deg, #8B5CF6, #EC4899)'
                    }}
                  />
                </div>

                <form noValidate autoComplete='off' onSubmit={handleLoginSubmit} className='flex flex-col gap-3'>
                  <div>
                    <TextField
                      autoFocus
                      fullWidth
                      type='email'
                      label='Tu dirección de correo'
                      placeholder='tu@empresa.com'
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      disabled={!turnstileToken || isLoading}
                    />
                    <Typography
                      variant='caption'
                      sx={{
                        display: 'block',
                        mt: 0.75,
                        px: 0.5,
                        fontSize: '0.75rem',
                        lineHeight: 1.35,
                        color: 'text.secondary'
                      }}
                    >
                      Ingresa tu correo para recibir un enlace de acceso seguro.
                    </Typography>
                  </div>

                  <div className='flex justify-center my-1'>
                    <Turnstile
                      siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '0x4AAAAAADojG4c1w81xFlb7'}
                      onSuccess={(token) => {
                        setTurnstileToken(token)
                        setError('')
                      }}
                    />
                  </div>

                  {error && <Typography color='error' align='center'>{error}</Typography>}

                  <Button fullWidth variant='contained' type='submit' disabled={!turnstileToken || isLoading}>
                    {isLoading ? 'Conectando...' : 'Continuar con Email'}
                  </Button>

                  <div className='flex items-center my-2'>
                    <Divider className='flex-grow' />
                    <Typography variant='body2' className='mx-4 text-gray-500'>O</Typography>
                    <Divider className='flex-grow' />
                  </div>

                  <Button
                    fullWidth
                    variant='outlined'
                    onClick={() => signIn('google')}
                    disabled={!turnstileToken || isLoading}
                    sx={{
                      borderColor: 'divider',
                      color: 'text.primary',
                      '&:hover': {
                        borderColor: 'primary.main',
                        backgroundColor: 'action.hover'
                      }
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" style={{ marginRight: '8px' }}>
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continuar con Google
                  </Button>

                  {!isVetMode && (
                    <>
                      <Button
                        fullWidth
                        variant='outlined'
                        disabled={true}
                        sx={{
                          borderColor: 'divider',
                          color: 'text.disabled',
                          mt: 1,
                          '&.Mui-disabled': {
                            borderColor: 'divider',
                            color: 'text.disabled'
                          }
                        }}
                      >
                        <svg width="18" height="18" viewBox="0 0 21 21" style={{ marginRight: '8px', opacity: 0.5 }}>
                          <path fill="#f25022" d="M1 1h9v9H1z"/>
                          <path fill="#7fba00" d="M11 1h9v9h-9z"/>
                          <path fill="#00a4ef" d="M1 11h9v9H1z"/>
                          <path fill="#ffb900" d="M11 11h9v9h-9z"/>
                        </svg>
                        Continuar con Microsoft 365
                      </Button>

                      <Button
                        fullWidth
                        variant='outlined'
                        disabled={true}
                        sx={{
                          borderColor: 'divider',
                          color: 'text.disabled',
                          mt: 1,
                          '&.Mui-disabled': {
                            borderColor: 'divider',
                            color: 'text.disabled'
                          }
                        }}
                      >
                        <i className="ri-shield-keyhole-line" style={{ marginRight: '8px', fontSize: '18px', opacity: 0.5 }}></i>
                        SSO / SAML Corporativo
                      </Button>
                    </>
                  )}

                  {isVetMode && (
                    <Box
                      sx={{
                        mt: 1.5,
                        p: 1.5,
                        borderRadius: 2,
                        textAlign: 'center',
                        backgroundColor: 'rgba(37, 211, 102, 0.08)',
                        border: '1px solid rgba(37, 211, 102, 0.25)'
                      }}
                    >
                      <Typography variant='caption' sx={{ color: 'text.secondary', fontSize: '0.78rem', lineHeight: 1.45, display: 'block' }}>
                        ¿Sin tiempo para configurar?{' '}
                        <Box
                          component='a'
                          href={vetWhatsAppUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          sx={{
                            color: '#34D399',
                            fontWeight: 700,
                            textDecoration: 'underline',
                            '&:hover': { color: '#6EE7B7' }
                          }}
                        >
                          Escríbenos por WhatsApp
                        </Box>{' '}
                        y lo dejamos listo gratis en 15 min.
                      </Typography>
                    </Box>
                  )}
                </form>
              </div>
            </Fade>
          ) : (
            <Fade in={isEmailSent}>
              <div className='flex flex-col gap-5 items-center text-center p-2'>
                <div className='flex justify-center mbe-1'>
                  <Logo scale={1.2} hideText={true} />
                </div>
                <Typography variant='h5'>¡Revisa tu bandeja de entrada!</Typography>
                <Typography variant='body1' className='mbs-1 text-gray-400'>
                  Te hemos enviado un enlace mágico a <strong>{email}</strong> para iniciar sesión.
                </Typography>
                <div
                  className="mt-3 p-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
                  style={{
                    color: 'var(--mui-palette-warning-main, #ff9800)',
                    backgroundColor: 'rgba(255, 152, 0, 0.1)',
                    border: '1px solid rgba(255, 152, 0, 0.3)'
                  }}
                >
                  <i className="ri-error-warning-line text-lg"></i>
                  Por favor, revisa también tu carpeta de Spam o Correo no deseado
                </div>
                <Button
                  variant="text"
                  className="mbs-4"
                  onClick={() => setIsEmailSent(false)}
                  style={{ textTransform: 'none', color: 'var(--mui-palette-text-secondary)' }}
                >
                  ¿No recibiste el correo? Intentar de nuevo
                </Button>
              </div>
            </Fade>
          )}
        </Paper>
      </Box>
    </Box>
  )
}

export default LoginScreen
