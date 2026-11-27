import { useState } from 'react'
import Wordmark from './Wordmark'

/**
 * A password screen in front of the whole site until launch.
 *
 * ponytail: browser-side lock only. It hides the site from casual visitors; the
 * pages' text and images are still in the downloaded bundle. For real
 * protection, lock it on the server. To remove at launch: set GATE_HASH to ''.
 *
 * GATE_HASH is the SHA-256 of the password (the password itself is kept outside
 * the repo). Web Crypto needs https (or localhost).
 */
const GATE_HASH = '67c8768341ff49422425cbf6170bfaf1036cb4b5549a53c5fd82109c4b880eaf'
const KEY = 'ri27-unlocked'

const sha256 = async (text) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

const remembered = () => {
  try {
    return sessionStorage.getItem(KEY) === GATE_HASH
  } catch {
    return false
  }
}

export default function SiteGate({ children }) {
  const [open, setOpen] = useState(() => !GATE_HASH || remembered())
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [shown, setShown] = useState(false)
  const [shake, setShake] = useState(false)

  if (open) return children

  const submit = async (e) => {
    e.preventDefault()
    const value = new FormData(e.currentTarget).get('password').trim()
    if (!value) return setError('Please enter the password.')
    setBusy(true)
    try {
      if ((await sha256(value)) === GATE_HASH) {
        try {
          sessionStorage.setItem(KEY, GATE_HASH)
        } catch {
          /* storage blocked: they will be asked again on reload */
        }
        setOpen(true)
      } else {
        setError('That password is not right. Please try again.')
        setShake(true)
      }
    } catch {
      setError('This page needs a secure (https) connection to unlock.')
    }
    setBusy(false)
  }

  return (
    <main className="site-gate">
      <div className="site-gate__glow" aria-hidden="true" />
      <Wordmark className="site-gate__wordmark" aria-hidden="true" />
      <form
        className={'site-gate__card' + (shake ? ' is-shaking' : '')}
        onSubmit={submit}
        onAnimationEnd={() => setShake(false)}
      >
        <span className="site-gate__badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            <path d="M12 15v2" />
          </svg>
        </span>
        <h1 className="site-gate__title">Rotary Institute 2027 – Goa</h1>
        <p className="site-gate__text">Please enter the password to continue.</p>
        <label className="visually-hidden" htmlFor="site-gate-password">Password</label>
        <div className="site-gate__field">
          <input
            id="site-gate-password"
            className="site-gate__input"
            name="password"
            type={shown ? 'text' : 'password'}
            placeholder="Password"
            autoComplete="current-password"
            autoFocus
            aria-invalid={!!error}
            aria-describedby="site-gate-error"
            onInput={() => error && setError('')}
          />
          <button
            type="button"
            className="site-gate__eye"
            aria-label={shown ? 'Hide password' : 'Show password'}
            aria-pressed={shown}
            onClick={() => setShown((v) => !v)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {shown && <path d="M3 3l18 18" />}
            </svg>
          </button>
        </div>
        <p id="site-gate-error" className="site-gate__error" role="alert">{error}</p>
        <button className="site-gate__btn" type="submit" disabled={busy}>
          <span>{busy ? 'Checking…' : 'Continue'}</span>
          {!busy && (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </button>
      </form>
    </main>
  )
}
