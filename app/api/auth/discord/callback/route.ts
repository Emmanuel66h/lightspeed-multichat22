import { exchangeDiscordCode, getDiscordUser } from '@/lib/discord'
import { NextRequest, NextResponse } from 'next/server'

/**
 * GET /api/auth/discord/callback
 * Handles Discord OAuth callback with authorization code
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const code = searchParams.get('code')
    const state = searchParams.get('state')
    const error = searchParams.get('error')

    // Check for errors from Discord
    if (error) {
      console.error('Discord OAuth error:', error)
      return NextResponse.redirect(
        new URL(`/auth?error=${encodeURIComponent(error)}`, request.url)
      )
    }

    // Validate state parameter
    const storedState = request.cookies.get('discord_oauth_state')?.value
    if (!state || state !== storedState) {
      console.error('State mismatch - potential CSRF attack')
      return NextResponse.redirect(
        new URL('/auth?error=state_mismatch', request.url)
      )
    }

    if (!code) {
      return NextResponse.redirect(
        new URL('/auth?error=missing_code', request.url)
      )
    }

    // Exchange code for access token
    const tokenData = await exchangeDiscordCode(code)

    // Get user information
    const user = await getDiscordUser(tokenData.access_token)

    // Here you would:
    // 1. Check if user exists in your database
    // 2. Create or update user account
    // 3. Set up session/authentication
    // 4. Link Discord account to existing Lightspeed account

    // For now, store the Discord user info in a secure session
    const response = NextResponse.redirect(new URL('/dashboard', request.url))

    // Set secure httpOnly cookie with Discord data
    response.cookies.set('discord_user', JSON.stringify(user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 604800, // 7 days
    })

    response.cookies.set('discord_token', tokenData.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: tokenData.expires_in,
    })

    // Clear the state cookie
    response.cookies.delete('discord_oauth_state')

    return response
  } catch (error) {
    console.error('Discord OAuth callback error:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.redirect(
      new URL(
        `/auth?error=${encodeURIComponent(errorMessage)}`,
        request.url
      )
    )
  }
}
