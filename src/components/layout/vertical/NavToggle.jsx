'use client'

// React Imports
import { useState, useEffect } from 'react'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { useSession } from 'next-auth/react'

const SIDEBAR_ALLOWED_EMAIL = 'rayccs@gmail.com'

const NavToggle = () => {
  // Hooks
  const { toggleVerticalNav, isBreakpointReached } = useVerticalNav()
  const { data: session } = useSession()
  const [isAllowedSidebarUser, setIsAllowedSidebarUser] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const emailCookie = document.cookie.split('; ').find(row => row.startsWith('user_email='))
    const cookieEmail = emailCookie ? decodeURIComponent(emailCookie.split('=')[1]) : ''
    const resolvedEmail = (session?.user?.email || cookieEmail || '').trim().toLowerCase()
    setIsAllowedSidebarUser(resolvedEmail === SIDEBAR_ALLOWED_EMAIL)
  }, [session?.user?.email])

  const isExecutive = (typeof window !== 'undefined' && localStorage.getItem('sdr_user_role') === 'EXECUTIVE') || session?.user?.role === 'EXECUTIVE'

  // Mostrar el botón del menú lateral únicamente para el usuario autorizado (rayccs@gmail.com)
  if (isExecutive || !isAllowedSidebarUser) return null

  const handleClick = () => {
    toggleVerticalNav()
  }

  return (
    <>
      {/* <i className='ri-menu-line text-xl cursor-pointer' onClick={handleClick} /> */}
      {/* Comment following code and uncomment above code in order to toggle menu on desktop screens as well */}
      {isBreakpointReached && <i className='ri-menu-line text-xl cursor-pointer' onClick={handleClick} />}
    </>
  )
}

export default NavToggle
