import { useEffect, useState } from 'react'

const config = {
  targetDate: '2027-06-23T00:00:00+04:00',
  instagramUrl: 'https://instagram.com/kupalle.ge/',
  telegramUrl: 'https://t.me/kupalle_fest',
  email: 'hello@kupalle.ge',
}

const asset = (name) => import.meta.env.BASE_URL + name

const TARGET = new Date(config.targetDate).getTime()

function getRemaining() {
  const diff = Math.max(0, TARGET - Date.now())
  return {
    done: diff === 0,
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  }
}

const pad = (n) => String(n).padStart(2, '0')

function Unit({ value, label }) {
  return (
    <div className="unit">
      <span className="value">{value}</span>
      <span className="label">{label}</span>
    </div>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M21.6 4.2 2.9 11.4c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5ZM9.9 14.6l-.4 4 -1.4-4.6 10.6-6.7-8.8 7.3Z"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m3.8 6.5 8.2 6.3 8.2-6.3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  const [t, setT] = useState(getRemaining)

  useEffect(() => {
    const id = setInterval(() => setT(getRemaining()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <main className="page">
      <div className="glow" aria-hidden="true" />

      <img className="symbol" src={asset('symbol.png')} alt="" />
      <h1 className="wordmark">
        <img src={asset('wordmark.png')} alt="KUPALLE" />
      </h1>

      <p className="when">June — July 2027</p>

      {t.done ? (
        <p className="now">It’s time.</p>
      ) : (
        <div className="timer" role="timer" aria-live="off">
          <Unit value={t.days} label="days" />
          <span className="sep">:</span>
          <Unit value={pad(t.hours)} label="hours" />
          <span className="sep">:</span>
          <Unit value={pad(t.minutes)} label="minutes" />
          <span className="sep">:</span>
          <Unit value={pad(t.seconds)} label="seconds" />
        </div>
      )}

      <nav className="links">
        <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
          <InstagramIcon />
          <span>Instagram</span>
        </a>
        <a href={config.telegramUrl} target="_blank" rel="noopener noreferrer">
          <TelegramIcon />
          <span>Telegram</span>
        </a>
        <a href={`mailto:${config.email}`}>
          <MailIcon />
          <span>{config.email}</span>
        </a>
      </nav>
    </main>
  )
}
