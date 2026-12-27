'use client'

import { useState, useEffect } from 'react'

export default function FloatingWhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  // Mostrar tooltip brevemente 4 segundos al cargar y luego contraer automáticamente
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false)
    }, 4000)
    return () => clearTimeout(timer)
  }, [])

  const isTooltipVisible = (!dismissed && showTooltip) || isHovered

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        pointerEvents: 'none'
      }}
    >
      {isTooltipVisible && (
        <div
          style={{
            pointerEvents: 'auto',
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            padding: '8px 12px 8px 14px',
            borderRadius: '18px',
            fontSize: '13px',
            fontWeight: 700,
            lineHeight: 1.3,
            maxWidth: 'min(260px, calc(100vw - 104px))',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <span>¿Necesitas ayuda, una llamada o soporte? Escríbenos 👋</span>
          <button
            type='button'
            aria-label='Cerrar mensaje de soporte'
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setDismissed(true)
              setShowTooltip(false)
              setIsHovered(false)
            }}
            style={{
              background: 'rgba(15, 23, 42, 0.08)',
              color: '#334155',
              border: 'none',
              borderRadius: '999px',
              width: '22px',
              height: '22px',
              minWidth: '22px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: 800,
              lineHeight: 1
            }}
          >
            ×
          </button>
        </div>
      )}

      <a
        href='https://wa.me/56954679270'
        target='_blank'
        rel='noopener noreferrer'
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          pointerEvents: 'auto',
          width: '56px',
          height: '56px',
          backgroundColor: '#25D366',
          color: 'white',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 10px 25px rgba(37, 211, 102, 0.48)',
          textDecoration: 'none',
          transition: 'transform 0.25s ease'
        }}
        aria-label='Contactar Soporte Nodepath por WhatsApp'
      >
        <i className='ri-whatsapp-line' style={{ fontSize: '30px' }}></i>
      </a>
    </div>
  )
}
