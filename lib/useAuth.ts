/**
 * React hook for authentication state management
 */

import { useEffect, useState } from 'react'
import { getDiscordSession } from './discord-client'

interface DiscordUser {
  id: string
  username: string
  email: string
  avatar: string | null
  verified: boolean
}

export function useAuth() {
  const [user, setUser] = useState<DiscordUser | null>(null)
  const [isLinked, setIsLinked] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadAuth() {
      try {
        // Check server session
        const session = await getDiscordSession()
        
        if (session?.user) {
          setUser(session.user)
          
          // Check if linked
          const linked = localStorage.getItem('lightspeed_discord_linked') === 'true'
          setIsLinked(linked)
        }
      } catch (err) {
        console.error('Auth load error:', err)
        setError('Failed to load authentication')
      } finally {
        setLoading(false)
      }
    }

    loadAuth()
  }, [])

  const linkAccount = async () => {
    try {
      localStorage.setItem('lightspeed_discord_linked', 'true')
      if (user) {
        localStorage.setItem('lightspeed_user', JSON.stringify(user))
      }
      setIsLinked(true)
      return true
    } catch (err) {
      console.error('Link error:', err)
      setError('Failed to link account')
      return false
    }
  }

  const logout = async () => {
    try {
      localStorage.removeItem('lightspeed_discord_linked')
      localStorage.removeItem('lightspeed_user')
      setUser(null)
      setIsLinked(false)
      
      // Call server disconnect
      await fetch('/api/auth/discord/disconnect', { method: 'POST' })
    } catch (err) {
      console.error('Logout error:', err)
      setError('Failed to logout')
    }
  }

  return {
    user,
    isLinked,
    loading,
    error,
    linkAccount,
    logout,
    isAuthenticated: !!user && isLinked,
  }
}
