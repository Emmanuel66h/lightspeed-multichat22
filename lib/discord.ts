/**
 * Discord OAuth utility functions
 */

export interface DiscordUser {
  id: string
  username: string
  email: string
  avatar: string | null
  verified: boolean
  locale?: string
}

export interface DiscordTokenResponse {
  access_token: string
  token_type: string
  expires_in: number
  refresh_token?: string
  scope: string
}

/**
 * Generate the Discord OAuth authorization URL
 */
export function getDiscordAuthUrl() {
  const clientId = process.env.DISCORD_CLIENT_ID
  const redirectUri = process.env.DISCORD_REDIRECT_URI
  const scopes = ['identify', 'email']
  
  if (!clientId || !redirectUri) {
    throw new Error('Discord OAuth environment variables not configured. Please set DISCORD_CLIENT_ID and DISCORD_REDIRECT_URI.')
  }
  
  const state = Buffer.from(Math.random().toString()).toString('base64')

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: scopes.join(' '),
    state,
  })

  return {
    url: `https://discord.com/api/oauth2/authorize?${params.toString()}`,
    state,
  }
}

/**
 * Exchange Discord authorization code for access token
 */
export async function exchangeDiscordCode(code: string): Promise<DiscordTokenResponse> {
  const clientId = process.env.DISCORD_CLIENT_ID
  const clientSecret = process.env.DISCORD_CLIENT_SECRET
  const redirectUri = process.env.DISCORD_REDIRECT_URI

  if (!clientId || !clientSecret || !redirectUri) {
    throw new Error('Discord OAuth environment variables not configured. Please set DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET, and DISCORD_REDIRECT_URI.')
  }

  const response = await fetch('https://discord.com/api/oauth2/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      grant_type: 'authorization_code',
      redirect_uri: redirectUri,
    }).toString(),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    console.error('Discord token exchange error:', errorData)
    throw new Error(`Discord token exchange failed: ${response.statusText}`)
  }

  return response.json()
}

/**
 * Get Discord user information using access token
 */
export async function getDiscordUser(accessToken: string): Promise<DiscordUser> {
  const response = await fetch('https://discord.com/api/users/@me', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Discord user: ${response.statusText}`)
  }

  return response.json()
}
