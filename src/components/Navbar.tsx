'use client'

import { signOut, useSession } from 'next-auth/react'
import { ArrowRightOnRectangleIcon, UserCircleIcon } from '@heroicons/react/24/outline'

export function Navbar() {
  const { data: session } = useSession()

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' })
  }

  if (!session) {
    return null
  }

  return (
    <nav className="border-b border-[#2a2d3a] bg-[#1a1d24] shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3b82f6]">
              <span className="text-sm font-bold text-white">L</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-100">
              Leads Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-[#9ca3af]">
              <UserCircleIcon className="h-5 w-5" />
              <span className="hidden sm:block">Admin</span>
            </div>
            
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 rounded-md bg-[#2a2d3a] px-3 py-2 text-sm font-medium text-[#d1d5db] hover:bg-[#374151] focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2 focus:ring-offset-[#1a1d24]"
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              <span className="hidden sm:block">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}