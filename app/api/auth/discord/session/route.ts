import { NextRequest, NextResponse } from 'next/server'

/**
 * GET /api/auth/discord/session
 * Returns the current Discord session/user information
 */
export async function GET(request: NextRequest) {
  try {
    const userCookie = request.cookies.get('discord_user')

    if (!userCookie) {
      return NextResponse.json({ user: null })
    }

    try {
      const user = JSON.parse(userCookie.value)
      return NextResponse.json({ user })
    } catch {
      return NextResponse.json({ user: null })
    }
  } catch (error) {
    console.error('Session fetch error:', error)
    return NextResponse.json({ user: null }, { status: 500 })
  }
}
