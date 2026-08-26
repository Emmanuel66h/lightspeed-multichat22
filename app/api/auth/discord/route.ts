import { getDiscordAuthUrl } from '@/lib/discord'
import { NextRequest, NextResponse } from 'next/server'

/**
 * GET /api/auth/discord
 * Initiates Discord OAuth flow by redirecting to Discord's authorization endpoint
 */
export async function GET(request: NextRequest) {
  try {
    const { url, state } = getDiscordAuthUrl()

    // In production, you'd want to store the state in a secure session/database
    // to prevent CSRF attacks. For now, we'll pass it as a cookie.
    const response = NextResponse.redirect(url)
    response.cookies.set('discord_oauth_state', state, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 600, // 10 minutes
    })

    return response
  } catch (error) {
    console.error('Discord OAuth initiation error:', error)
    return NextResponse.json(
      { error: 'Failed to initiate Discord OAuth' },
      { status: 500 }
    )
  }
}
