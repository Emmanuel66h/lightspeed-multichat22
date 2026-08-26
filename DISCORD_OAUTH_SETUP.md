# Discord OAuth Integration Guide

This project now includes Discord OAuth integration for authentication. Follow these steps to set it up.

## 1. Create a Discord Application

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application"
3. Name it "Lightspeed Labz" (or your desired name)
4. Go to the "OAuth2" section
5. Copy your **Client ID** and generate a **Client Secret**

## 2. Add OAuth2 Redirect URIs

In the OAuth2 section, add these redirect URIs:

**Development:**
```
http://localhost:3000/api/auth/discord/callback
```

**Production:**
```
https://www.lightspeedlabz.online/api/auth/discord/callback
```

## 3. Configure Environment Variables

Create a `.env.local` file in the project root (already provided) and update it with your Discord credentials:

```env
DISCORD_CLIENT_ID=YOUR_DISCORD_CLIENT_ID
DISCORD_CLIENT_SECRET=YOUR_DISCORD_CLIENT_SECRET
DISCORD_REDIRECT_URI=http://localhost:3000/api/auth/discord/callback
```

**For Production (Vercel):**
Add these as environment variables in your Vercel project settings:
- `DISCORD_CLIENT_ID`
- `DISCORD_CLIENT_SECRET`
- `DISCORD_REDIRECT_URI` = `https://www.lightspeedlabz.online/api/auth/discord/callback`

## 4. OAuth Flow

The implementation follows this flow:

```
User clicks "Connect Discord"
        ↓
/api/auth/discord
(redirect to Discord authorization)
        ↓
User approves access
        ↓
Discord redirects to /api/auth/discord/callback
        ↓
Exchange authorization code for access token (server-side)
        ↓
Fetch Discord user information
        ↓
Create/update user session
        ↓
Redirect to /dashboard
```

## 5. API Endpoints

### `GET /api/auth/discord`
Initiates the Discord OAuth flow by redirecting to Discord's authorization endpoint.

**Query Parameters:**
- None required

**Example:**
```javascript
window.location.href = '/api/auth/discord'
```

### `GET /api/auth/discord/callback`
Handles the OAuth callback from Discord.

**Query Parameters (from Discord):**
- `code`: Authorization code
- `state`: CSRF protection token
- `error`: Error code (if authorization failed)

This endpoint automatically:
1. Validates the state parameter
2. Exchanges the code for an access token (server-side, secure)
3. Fetches user information from Discord
4. Sets secure httpOnly cookies with user data
5. Redirects to `/dashboard`

### `GET /api/auth/discord/session`
Returns the current Discord session information.

**Response:**
```json
{
  "user": {
    "id": "123456789",
    "username": "username",
    "email": "user@example.com",
    "avatar": "avatar_hash_or_null",
    "verified": true
  }
}
```

### `POST /api/auth/discord/disconnect`
Clears the Discord session and cookies.

**Response:**
```json
{
  "success": true
}
```

## 6. Client-Side Usage

### Connect to Discord
```typescript
import { connectDiscord } from '@/lib/discord-client'

async function handleConnect() {
  await connectDiscord()
}
```

### Get Current Session
```typescript
import { getDiscordSession } from '@/lib/discord-client'

const session = await getDiscordSession()
if (session?.user) {
  console.log('Logged in as:', session.user.username)
}
```

### Disconnect
```typescript
import { disconnectDiscord } from '@/lib/discord-client'

async function handleDisconnect() {
  await disconnectDiscord()
}
```

## 7. Security Features

✅ **CSRF Protection**: Uses state parameter validation
✅ **Secure Token Exchange**: Done server-side, not exposed to client
✅ **HttpOnly Cookies**: Discord tokens stored securely, inaccessible to JavaScript
✅ **HTTPS in Production**: Secure flag set for cookies in production
✅ **Token Expiration**: Respects Discord's token expiration times

## 8. Next Steps

The current implementation stores Discord user data in cookies. To make this production-ready, you should:

1. **Database Integration**: Store Discord user data in your database instead of cookies
2. **Session Management**: Implement proper session management (e.g., using database sessions or JWT)
3. **Account Linking**: Link Discord accounts to existing Lightspeed accounts
4. **User Dashboard**: Create a dashboard to display user info and settings
5. **Bot Integration**: Set up the Discord Activity/Bot for MultiChat functionality

## 9. Discord Activity Setup (Next Phase)

Once authentication is working, you'll need to:
1. Create a Discord Bot for the MultiChat Activity
2. Set up bot OAuth2 scopes (applications.commands, bot)
3. Implement Discord Activity handlers
4. Configure WebSocket connections for real-time chat

## Troubleshooting

### "Invalid OAuth2 credentials"
- Check that DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET are correct
- Ensure the redirect URI matches exactly in Discord Developer Portal

### "State parameter mismatch"
- Cookies might not be persisting correctly
- Check that cookies are enabled in your browser
- Ensure the request is over HTTPS in production

### "Failed to fetch Discord user"
- Access token might be expired
- Check the Discord API status at [Discord Status](https://discordstatus.com)
- Verify the user hasn't revoked permissions

## References

- [Discord OAuth2 Documentation](https://discord.com/developers/docs/topics/oauth2)
- [Discord API Documentation](https://discord.com/developers/docs/intro)
- [Discord Developer Portal](https://discord.com/developers/applications)
