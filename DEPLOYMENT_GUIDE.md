# Deployment Guide for Lightspeed Labz

Your Discord OAuth integration is ready for production deployment! Follow these steps to deploy to Vercel.

## Pre-Deployment Checklist

- [x] Discord OAuth implemented
- [x] Environment variables configured locally
- [x] Account linking system working
- [x] Dashboard page created
- [ ] Discord Developer Portal configured for production
- [ ] Vercel environment variables set
- [ ] Deploy to production

## Step 1: Update Discord Developer Portal

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Select your "Lightspeed Labz" application
3. Go to **OAuth2 → Redirects**
4. Add your production redirect URI:
   ```
   https://www.lightspeedlabz.online/api/auth/discord/callback
   ```
   ✅ Keep the localhost URL for local testing too:
   ```
   http://localhost:3000/api/auth/discord/callback
   ```

## Step 2: Set Environment Variables in Vercel

1. Go to [Vercel Dashboard](https://vercel.com)
2. Select your **lightspeedlabz** project
3. Go to **Settings → Environment Variables**
4. Add these three variables:

| Key | Value | Environments |
|-----|-------|--------------|
| `DISCORD_CLIENT_ID` | `1542098868546834472` | Production, Preview, Development |
| `DISCORD_CLIENT_SECRET` | `LtdbjLBZ1wNYTq7Lc8rinhfZ7Y2y7jl_` | Production, Preview, Development |
| `DISCORD_REDIRECT_URI` | `https://www.lightspeedlabz.online/api/auth/discord/callback` | Production, Preview |

**For Development in Vercel:**
- `DISCORD_REDIRECT_URI` = `http://localhost:3000/api/auth/discord/callback`

5. Click "Save" for each variable

## Step 3: Deploy to Production

### Option A: Deploy via Git (Recommended)

```bash
# 1. Commit your changes
git add .
git commit -m "feat: Add Discord OAuth integration with account linking"

# 2. Push to your main/production branch
git push origin main

# Vercel will automatically deploy!
```

### Option B: Deploy via Vercel CLI

```bash
# 1. Install Vercel CLI (if not already installed)
npm install -g vercel

# 2. Deploy
vercel --prod
```

### Option C: Deploy via Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com)
2. Your project should show recent commits
3. Click "Deploy" next to the latest commit

## Step 4: Verify Production Deployment

After deployment completes:

1. **Visit your site:**
   ```
   https://www.lightspeedlabz.online/auth
   ```

2. **Test the Discord OAuth flow:**
   - Click "Connect with Discord"
   - You should be redirected to Discord OAuth
   - Approve access
   - You should be redirected back to dashboard

3. **Check the debug endpoint:**
   ```
   https://www.lightspeedlabz.online/api/auth/discord/debug
   ```
   Should show:
   ```json
   {
     "configured": true,
     "clientIdSet": true,
     "clientSecretSet": true,
     "redirectUriSet": true,
     "clientId": "1542098868546834472",
     "redirectUri": "https://www.lightspeedlabz.online/api/auth/discord/callback",
     "timestamp": "2026-08-26T..."
   }
   ```

## Step 5: Monitor Deployment

Check Vercel dashboard for:
- ✅ Deployment status (should be "Ready")
- ✅ No build errors
- ✅ All environment variables loaded
- ✅ Preview URL working

## Troubleshooting Deployment

### Issue: "Invalid OAuth2 credentials" on production

**Fix:**
1. Verify Discord redirect URIs in Developer Portal
2. Check Vercel environment variables are set correctly
3. Verify `DISCORD_CLIENT_SECRET` hasn't been regenerated
4. Clear Vercel cache and redeploy

### Issue: 404 on `/dashboard` after login

**Fix:**
1. Verify `app/dashboard/page.tsx` is in git
2. Check build output in Vercel: Settings → Deployments
3. Rebuild: Settings → Git → Disconnect & Reconnect

### Issue: Environment variables not loading

**Fix:**
1. Go to Vercel Settings → Environment Variables
2. Delete and re-add the variables
3. Redeploy the project
4. Wait 2-3 minutes for changes to propagate

## Project Structure After Deployment

```
lightspeedlabz.online/
├── /auth                           # Authentication page
│   └── "Connect with Discord" button
├── /api/auth/discord               # OAuth initiation
├── /api/auth/discord/callback       # OAuth callback handler
├── /api/auth/discord/session        # Session check endpoint
├── /api/auth/discord/debug          # Configuration debug
├── /api/auth/discord/disconnect     # Logout endpoint
├── /dashboard                       # User dashboard (logged-in only)
└── /api/...                         # Other API routes
```

## What's Live Now

### ✅ In Production
- Discord OAuth 2.0 authentication
- Secure server-side token exchange
- Account linking system
- User dashboard
- Session persistence
- Debug endpoint

### 📋 Add Next (Optional)
- Database for user storage (Firebase/Postgres)
- Custom Lightspeed account creation
- Password-based login
- User settings page
- Discord Activity for MultiChat

## Monitoring & Logging

### View Vercel Logs

```bash
vercel logs lightspeedlabz.online
```

### Check Deployment Status

```bash
vercel projects list
vercel deployments --project lightspeedlabz
```

## Rollback If Needed

If something breaks:

```bash
# View previous deployments
vercel deployments

# Rollback to previous version
vercel promote <DEPLOYMENT_ID>
```

## Security Notes

🔒 **Never commit `.env.local`** - Keep secrets in Vercel only
🔒 **Use HTTPS only** - Vercel provides automatic HTTPS
🔒 **Regenerate secret if exposed** - In Discord Developer Portal
🔒 **Monitor API usage** - Check Vercel analytics

## Next Steps After Deployment

1. **Test OAuth flow** on production site
2. **Share login URL** with users: `https://www.lightspeedlabz.online/auth`
3. **Monitor logs** for errors: `vercel logs lightspeedlabz.online`
4. **Gather feedback** on authentication experience
5. **Plan Phase 2**: Database integration, more auth providers

## Support & Resources

- [Vercel Docs](https://vercel.com/docs)
- [Discord OAuth Docs](https://discord.com/developers/docs/topics/oauth2)
- [Next.js Deployment](https://nextjs.org/docs/app/building-your-application/deploying)

---

**Questions?** Check the other guides:
- `DISCORD_OAUTH_SETUP.md` - OAuth setup details
- `AUTH_PERSISTENCE_GUIDE.md` - How to use auth in your app
- `IMPLEMENTATION_SUMMARY.md` - What was implemented
