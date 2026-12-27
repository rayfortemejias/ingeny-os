'use client'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { useSession } from 'next-auth/react'

const NavToggle = () => {
  // Hooks
  const { toggleVerticalNav, isBreakpointReached } = useVerticalNav()
  const { data: session } = useSession()

  const isExecutive = (typeof window !== 'undefined' && localStorage.getItem('sdr_user_role') === 'EXECUTIVE') || session?.user?.role === 'EXECUTIVE'
  // Menú lateral oculto temporalmente (cambiar a false junto con Navigation.jsx para reactivarlo)
  const HIDE_SIDEBAR_TEMPORARILY = true
  if (isExecutive || HIDE_SIDEBAR_TEMPORARILY) return null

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
