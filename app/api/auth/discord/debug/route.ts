import { NextRequest, NextResponse } from 'next/server'

/**
 * GET /api/auth/discord/debug
 * Debug endpoint to verify Discord OAuth configuration
 * Only shows safe configuration (no secrets)
 */
export async function GET(request: NextRequest) {
  try {
    const clientId = process.env.DISCORD_CLIENT_ID
    const clientSecret = process.env.DISCORD_CLIENT_SECRET
    const redirectUri = process.env.DISCORD_REDIRECT_URI

    const config = {
      configured: !!clientId && !!clientSecret && !!redirectUri,
      clientIdSet: !!clientId,
      clientSecretSet: !!clientSecret,
      redirectUriSet: !!redirectUri,
      clientId: clientId || 'NOT SET',
      redirectUri: redirectUri || 'NOT SET',
      timestamp: new Date().toISOString(),
    }

    return NextResponse.json(config)
  } catch (error) {
    console.error('Debug endpoint error:', error)
    return NextResponse.json(
      { error: 'Debug endpoint error' },
      { status: 500 }
    )
  }
}
