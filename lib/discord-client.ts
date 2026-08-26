/**
 * Discord session/auth utilities for client-side usage
 */

/**
 * Initiate Discord OAuth flow by redirecting to the authorization endpoint
 */
export async function connectDiscord() {
  try {
    window.location.href = '/api/auth/discord'
  } catch (error) {
    console.error('Failed to connect Discord:', error)
    throw error
  }
}

/**
 * Get Discord user from session/cookie (client-side)
 * Note: Cookies are httpOnly by default, so you'll need a server route to read them
 */
export async function getDiscordSession() {
  try {
    const response = await fetch('/api/auth/discord/session')
    if (!response.ok) return null
    return response.json()
  } catch (error) {
    console.error('Failed to get Discord session:', error)
    return null
  }
}

/**
 * Disconnect Discord account
 */
export async function disconnectDiscord() {
  try {
    const response = await fetch('/api/auth/discord/disconnect', {
      method: 'POST',
    })
    if (!response.ok) {
      throw new Error('Failed to disconnect Discord')
    }
    window.location.href = '/auth'
  } catch (error) {
    console.error('Failed to disconnect Discord:', error)
    throw error
  }
}
