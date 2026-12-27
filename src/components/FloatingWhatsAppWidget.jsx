'use client'

import { useState } from 'react'

export default function FloatingWhatsAppWidget() {
  const [isHovered, setIsHovered] = useState(false)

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
      {/* Tooltip visible solo en hover (desktop) para nunca tapar botones ni contenido */}
      {isHovered && (
        <div
          className='hidden md:flex'
          style={{
            pointerEvents: 'none',
            backgroundColor: '#FFFFFF',
            color: '#0F172A',
            padding: '8px 14px',
            borderRadius: '18px',
            fontSize: '13px',
            fontWeight: 700,
            lineHeight: 1.3,
            maxWidth: '255px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.32)',
            alignItems: 'center'
          }}
        >
          <span>¿Necesitas ayuda, una llamada o soporte? Escríbenos 👋</span>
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
        aria-label='¿Necesitas ayuda, una llamada o soporte? Escríbenos por WhatsApp'
        title='¿Necesitas ayuda, una llamada o soporte? Escríbenos 👋'
      >
        <i className='ri-whatsapp-line' style={{ fontSize: '30px' }}></i>
      </a>
    </div>
  )
}
