/**
 * Authentication utilities for persisting user login
 */

export interface LightspeedUser {
  discordId: string
  username: string
  email: string
  avatar?: string
  verified: boolean
  linkedAt?: string
}

/**
 * Check if user is currently logged in via Discord
 */
export async function isUserLoggedIn(): Promise<boolean> {
  try {
    const response = await fetch('/api/auth/discord/session')
    if (!response.ok) return false
    const data = await response.json()
    return !!data.user
  } catch (error) {
    console.error('Failed to check login status:', error)
    return false
  }
}

/**
 * Get current logged-in user
 */
export async function getCurrentUser(): Promise<LightspeedUser | null> {
  try {
    const response = await fetch('/api/auth/discord/session')
    if (!response.ok) return null
    const data = await response.json()
    
    if (data.user) {
      return {
        discordId: data.user.id,
        username: data.user.username,
        email: data.user.email,
        avatar: data.user.avatar,
        verified: data.user.verified,
      }
    }
    return null
  } catch (error) {
    console.error('Failed to get current user:', error)
    return null
  }
}

/**
 * Check if user has linked Discord account to Lightspeed
 */
export function isAccountLinked(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem('lightspeed_discord_linked') === 'true'
}

/**
 * Get linked Lightspeed user from localStorage
 */
export function getLinkedUser(): LightspeedUser | null {
  if (typeof window === 'undefined') return null
  const userJson = localStorage.getItem('lightspeed_user')
  if (!userJson) return null
  
  try {
    return JSON.parse(userJson)
  } catch {
    return null
  }
}

/**
 * Redirect to login if not authenticated
 */
export function requireAuth() {
  if (typeof window !== 'undefined' && !isAccountLinked()) {
    window.location.href = '/auth'
  }
}
