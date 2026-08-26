'use client'

import { FormEvent, useState, useEffect } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Eye, EyeOff, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { connectDiscord, getDiscordSession } from '@/lib/discord-client'

export default function AuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [showPassword, setShowPassword] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [discordLoading, setDiscordLoading] = useState(false)
  const [hasDiscordSession, setHasDiscordSession] = useState(false)

  useEffect(() => {
    // Check if user already has Discord session
    async function checkSession() {
      try {
        const session = await getDiscordSession()
        if (session?.user) {
          setHasDiscordSession(true)
        }
      } catch (error) {
        console.error('Session check failed:', error)
      }
    }

    checkSession()
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  function switchMode(nextMode: 'signin' | 'signup') {
    setMode(nextMode)
    setSubmitted(false)
  }

  async function handleDiscordConnect() {
    setDiscordLoading(true)
    try {
      if (hasDiscordSession) {
        // Already logged in with Discord, go to dashboard
        window.location.href = '/dashboard'
      } else {
        // Initiate new Discord OAuth
        await connectDiscord()
      }
    } catch (error) {
      console.error('Discord connection failed:', error)
      setDiscordLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <a className="brand auth-brand" href="/"><span className="brand-mark"><span /></span><span>LIGHTSPEED <b>LABZ</b></span></a>
        <a className="auth-back" href="/"><ArrowLeft /> Back to site</a>

        <section className="auth-layout">
          <div className="auth-intro">
            <p className="eyebrow"><span className="kenya-dot" /> The lab</p>
            <h1>{mode === 'signin' ? <>Welcome<br /><em>back.</em></> : <>Make room<br /><em>to build.</em></>}</h1>
            <p>{mode === 'signin' ? 'Pick up where you left off. Your next good idea is already waiting.' : 'Create your Lightspeed account and keep your experiments close.'}</p>
            <div className="auth-signal"><span /><span /><span /><small>NAIROBI / EVERYWHERE</small></div>
          </div>

          <div className="auth-panel">
            <div className="auth-tabs" role="tablist" aria-label="Account access">
              <button className={mode === 'signin' ? 'active' : ''} onClick={() => switchMode('signin')} role="tab" aria-selected={mode === 'signin'}>Sign in</button>
              <button className={mode === 'signup' ? 'active' : ''} onClick={() => switchMode('signup')} role="tab" aria-selected={mode === 'signup'}>Sign up</button>
            </div>

            <div className="auth-oauth">
              <button 
                type="button"
                className="discord-button"
                onClick={handleDiscordConnect}
                disabled={discordLoading}
              >
                <svg width="24" height="24" viewBox="0 0 127.14 96.36" fill="currentColor">
                  <g id="Discord_Logos" data-name="Discord Logos">
                    <g id="Discord_Logo_-_Large_-_White" data-name="Discord Logo - Large - White">
                      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0A105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a77.15,77.15,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.22,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60.55,31,54s5-11.74,11.47-11.74c6.52,0,11.66,5.16,11.48,11.74S48.88,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60.55,73.25,54s5-11.74,11.44-11.74c6.53,0,11.67,5.16,11.49,11.74S91.16,65.69,84.69,65.69Z"/>
                    </g>
                  </g>
                </svg>
                {discordLoading ? 'Loading...' : hasDiscordSession ? 'Go to Dashboard' : 'Connect with Discord'}
              </button>
              <p className="auth-oauth-note">{hasDiscordSession ? 'You\'re already connected' : 'Sign in with your Discord account'}</p>
            </div>

            {submitted ? <div className="auth-success" role="status"><span><Check /></span><h2>{mode === 'signin' ? 'You are on the list.' : 'You are in.'}</h2><p>This is a demo flow for now. Connect your auth provider here when you are ready to make it live.</p><button className="auth-submit" onClick={() => setSubmitted(false)}>Back to form <ArrowUpRight /></button></div> : <form onSubmit={handleSubmit}>
              {mode === 'signup' && <label><span>Display name</span><div className="auth-input"><UserRound /><input name="name" type="text" placeholder="Your name" required /></div></label>}
              <label><span>Email address</span><div className="auth-input"><Mail /><input name="email" type="email" placeholder="you@example.com" required /></div></label>
              <label><span>Password</span><div className="auth-input"><LockKeyhole /><input name="password" type={showPassword ? 'text' : 'password'} placeholder="At least 8 characters" minLength={8} required /><button type="button" className="password-toggle" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff /> : <Eye />}</button></div></label>
              {mode === 'signin' && <a className="forgot-link" href="mailto:lightspeedlabz@gmail.com?subject=Reset%20my%20password">Forgot your password?</a>}
              {mode === 'signup' && <label className="consent"><input type="checkbox" required /><span>I agree to receive occasional updates from Lightspeed Labz.</span></label>}
              <button className="auth-submit" type="submit">{mode === 'signin' ? 'Continue to Labz' : 'Create account'} <ArrowUpRight /></button>
            </form>}
            <p className="auth-footnote">By continuing, you agree to use Lightspeed Labz with good intent.</p>
          </div>
        </section>
      </div>
    </main>
  )
}
