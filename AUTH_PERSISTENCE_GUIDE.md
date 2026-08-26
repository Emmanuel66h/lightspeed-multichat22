# User Authentication & Login Persistence Guide

Your Lightspeed Labz project now has a complete Discord OAuth authentication system that **persists across your website**.

## Flow Overview

```
1. User clicks "Connect Discord" at /auth
2. Redirected to Discord OAuth authorization
3. User approves access
4. Server exchanges code for access token (secure, httpOnly)
5. Redirected to /dashboard
6. User clicks "Link to Lightspeed Account" 
7. Account linked & stored in localStorage
8. User can now navigate website while logged in
9. Session persists even if they reload the page
```

## Using Auth Across Your Website

### Option 1: Using the `useAuth` Hook (Recommended)

The easiest way to check if a user is logged in:

```tsx
'use client'

import { useAuth } from '@/lib/useAuth'

export default function MyPage() {
  const { user, isAuthenticated, loading } = useAuth()

  if (loading) return <p>Loading...</p>

  if (!isAuthenticated) {
    return <p>Please <a href="/auth">log in</a> to continue</p>
  }

  return (
    <div>
      <h1>Welcome, {user?.username}!</h1>
      <p>Email: {user?.email}</p>
    </div>
  )
}
```

### Option 2: Using Auth Utils (Server/Client)

```tsx
import { getCurrentUser, isUserLoggedIn } from '@/lib/auth-utils'

// Client-side
export default function MyComponent() {
  const loggedIn = await isUserLoggedIn()
  const user = await getCurrentUser()
  
  return <p>{user?.username}</p>
}
```

### Option 3: Check Local Linked Status

```tsx
import { isAccountLinked, getLinkedUser } from '@/lib/auth-utils'

export default function Header() {
  const linked = isAccountLinked()
  const user = getLinkedUser()

  return (
    <nav>
      {linked ? (
        <span>{user?.username}</span>
      ) : (
        <a href="/auth">Sign in</a>
      )}
    </nav>
  )
}
```

## Protected Pages

To create a protected page that redirects to login if not authenticated:

```tsx
'use client'

import { useAuth } from '@/lib/useAuth'
import { useEffect } from 'react'

export default function ProtectedPage() {
  const { user, isAuthenticated, loading } = useAuth()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      window.location.href = '/auth'
    }
  }, [isAuthenticated, loading])

  if (loading || !isAuthenticated) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <h1>Welcome, {user?.username}</h1>
      <p>This page is only visible to logged-in users</p>
    </div>
  )
}
```

## Session Storage Details

### Server-Side (Secure)
- Discord access token stored in **httpOnly cookie** 
- Cannot be accessed by JavaScript
- Automatically sent with requests
- Expires per Discord's token expiration

### Client-Side (For UX)
- Linked status stored in `localStorage.lightspeed_discord_linked`
- User info stored in `localStorage.lightspeed_user`
- Used to show/hide UI without server calls
- Survives page reloads

## API Endpoints

### Check Session
```
GET /api/auth/discord/session
Response: { user: { id, username, email, avatar, verified } }
```

### Get Debug Info
```
GET /api/auth/discord/debug
Response: { configured: true, clientIdSet: true, ... }
```

### Disconnect
```
POST /api/auth/discord/disconnect
```

## Navbar Integration Example

```tsx
'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/useAuth'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()

  return (
    <nav>
      <Link href="/">Home</Link>
      
      {isAuthenticated ? (
        <>
          <span>{user?.username}</span>
          <Link href="/dashboard">Dashboard</Link>
          <button onClick={() => {
            logout()
            window.location.href = '/auth'
          }}>
            Sign Out
          </button>
        </>
      ) : (
        <Link href="/auth">Sign In</Link>
      )}
    </nav>
  )
}
```

## Current State

### ✅ Implemented
- Discord OAuth 2.0 flow
- Secure server-side token exchange
- Session persistence via secure cookies
- Account linking via localStorage
- Dashboard showing user info
- Auth utilities and hooks
- Protected page patterns

### 📋 Coming Next (Phase 2)
- Database integration (move from cookies to DB sessions)
- Custom Lightspeed account creation
- Password-based login option
- Two-factor authentication
- Account management UI
- Subscription/billing integration

## Testing the Flow

1. **Visit auth page**
   ```
   http://localhost:3000/auth
   ```

2. **Click "Connect Discord"**
   - Redirected to Discord OAuth
   - Approve access
   - Redirected back

3. **Link account**
   - Click "Link to Lightspeed Account"
   - Account now linked

4. **Test persistence**
   - Reload page
   - You're still logged in
   - Check localStorage in DevTools

5. **Test protected page**
   ```
   http://localhost:3000/dashboard
   ```
   - Only accessible when linked

## Security Notes

🔒 **CSRF Protection** - State parameter validated
🔒 **Token Security** - httpOnly cookies, server-side exchange
🔒 **Session Tracking** - Automatic expiration
🔒 **No Secrets in Client** - All sensitive data server-side

⚠️ **localStorage Warning** - Don't store sensitive data there beyond user ID
⚠️ **HTTPS in Production** - Always use HTTPS with Secure cookies

## Troubleshooting

### "Account didn't link"
- Check browser console for errors
- Verify localStorage is enabled
- Try clearing localStorage and linking again

### "Session lost after reload"
- Check that httpOnly cookie is being set
- Verify API endpoint responds correctly
- Check browser DevTools → Application → Cookies

### "Still getting 404 on /dashboard"
- Restart dev server: `pnpm dev`
- Clear `.next` folder: `rm -r .next`
- Rebuild: `pnpm build`

## Next Steps

1. Customize auth UI to match your brand
2. Add more user fields to linking
3. Create user settings page
4. Add social media sharing of achievements
5. Implement Discord Activity for MultiChat
