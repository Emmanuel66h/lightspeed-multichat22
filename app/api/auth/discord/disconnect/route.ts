import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/auth/discord/disconnect
 * Clears the Discord session
 */
export async function POST(request: NextRequest) {
  try {
    const response = NextResponse.json({ success: true })

    // Clear Discord-related cookies
    response.cookies.delete('discord_user')
    response.cookies.delete('discord_token')
    response.cookies.delete('discord_oauth_state')

    return response
  } catch (error) {
    console.error('Discord disconnect error:', error)
    return NextResponse.json(
      { error: 'Failed to disconnect Discord' },
      { status: 500 }
    )
  }
}
