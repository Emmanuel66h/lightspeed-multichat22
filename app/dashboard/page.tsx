'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { getDiscordSession, disconnectDiscord } from '@/lib/discord-client'

interface DiscordUser {
  id: string
  username: string
  email: string
  avatar: string | null
  verified: boolean
}

export default function Dashboard() {
  const [user, setUser] = useState<DiscordUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [disconnecting, setDisconnecting] = useState(false)
  const [linked, setLinked] = useState(false)

  useEffect(() => {
    async function loadSession() {
      try {
        const session = await getDiscordSession()
        if (session?.user) {
          setUser(session.user)
          // Check if already linked in localStorage
          const linkedAccount = localStorage.getItem('lightspeed_discord_linked')
          setLinked(linkedAccount === 'true')
        } else {
          // Redirect to auth if no session
          window.location.href = '/auth'
        }
      } catch (error) {
        console.error('Failed to load session:', error)
        window.location.href = '/auth'
      } finally {
        setLoading(false)
      }
    }

    loadSession()
  }, [])

  async function handleLinkAccount() {
    // Store the linked status
    localStorage.setItem('lightspeed_discord_linked', 'true')
    localStorage.setItem('lightspeed_user', JSON.stringify(user))
    setLinked(true)
  }

  async function handleDisconnect() {
    setDisconnecting(true)
    try {
      // Clear local storage
      localStorage.removeItem('lightspeed_discord_linked')
      localStorage.removeItem('lightspeed_user')
      await disconnectDiscord()
    } catch (error) {
      console.error('Failed to disconnect:', error)
      setDisconnecting(false)
    }
  }

  if (loading) {
    return (
      <main className="auth-page">
        <div className="auth-shell">
          <div className="auth-panel">
            <p>Loading...</p>
          </div>
        </div>
      </main>
    )
  }

  if (!user) {
    return (
      <main className="auth-page">
        <div className="auth-shell">
          <div className="auth-panel">
            <p>No user found. Redirecting...</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <a className="brand auth-brand" href="/"><span className="brand-mark"><span /></span><span>LIGHTSPEED <b>LABZ</b></span></a>
        <a className="auth-back" href="/" onClick={(e) => { e.preventDefault(); window.location.href = '/'; }}><ArrowLeft /> Back to site</a>

        <section className="auth-layout">
          <div className="auth-intro">
            <p className="eyebrow"><span className="kenya-dot" /> Dashboard</p>
            <h1>Welcome,<br /><em>{user.username}.</em></h1>
            <p>You're connected via Discord OAuth. Your Lightspeed Labz account is ready to go.</p>
            <div className="auth-signal"><span /><span /><span /><small>CONNECTED</small></div>
          </div>

          <div className="auth-panel">
            <div className="dashboard-card">
              <h2>Discord Account</h2>
              <div className="user-info">
                <p><strong>Username:</strong> {user.username}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Verified:</strong> {user.verified ? '✅ Yes' : '❌ No'}</p>
              </div>
            </div>

            <div className="dashboard-card">
              <h2>Account Status</h2>
              <p>Your Discord account is successfully connected to Lightspeed Labz.</p>
              <p className="info-text">Session stored securely with httpOnly cookies.</p>
              {linked && (
                <div className="linked-status">
                  <Check size={16} /> Account Linked to Lightspeed
                </div>
              )}
            </div>

            <div className="dashboard-actions">
              {!linked ? (
                <button 
                  className="auth-submit" 
                  onClick={handleLinkAccount}
                >
                  Link to Lightspeed Account
                </button>
              ) : (
                <div className="linked-message">
                  ✅ Your Lightspeed account is linked to Discord
                </div>
              )}
              
              <button 
                className="auth-submit disconnect-btn" 
                onClick={handleDisconnect}
                disabled={disconnecting}
              >
                {disconnecting ? 'Disconnecting...' : 'Disconnect Discord'}
              </button>
            </div>

            <p className="auth-footnote">Next: Set up the Discord Activity for MultiChat functionality.</p>
          </div>
        </section>
      </div>

      <style jsx>{`
        .dashboard-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 20px;
        }

        .dashboard-card h2 {
          font-size: 18px;
          font-weight: 600;
          margin-bottom: 16px;
          color: #fff;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .user-info p {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
          font-family: 'Courier New', monospace;
        }

        .user-info strong {
          color: rgba(255, 255, 255, 0.9);
          font-weight: 600;
        }

        .info-text {
          font-size: 12px !important;
          color: rgba(255, 255, 255, 0.5) !important;
          margin-top: 8px !important;
        }

        .linked-status {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          padding: 12px;
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 8px;
          color: #22c55e;
          font-size: 14px;
          font-weight: 500;
        }

        .dashboard-actions {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .linked-message {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 8px;
          padding: 16px;
          color: #22c55e;
          font-weight: 500;
          text-align: center;
        }

        .disconnect-btn {
          background: rgba(239, 68, 68, 0.1) !important;
          border: 1px solid rgba(239, 68, 68, 0.3) !important;
          color: #ef4444 !important;
        }

        .disconnect-btn:hover:not(:disabled) {
          background: rgba(239, 68, 68, 0.2) !important;
        }
      `}</style>
    </main>
  )
}
