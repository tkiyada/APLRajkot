import { useState, useEffect } from 'react'
import './Hero.css'

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, mins: 15, secs: 30 })
  const [particles] = useState(() => 
    [...Array(20)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${3 + Math.random() * 4}s`,
      width: `${2 + Math.random() * 4}px`,
      height: `${2 + Math.random() * 4}px`,
    }))
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, mins, secs } = prev
        secs--
        if (secs < 0) { secs = 59; mins-- }
        if (mins < 0) { mins = 59; hours-- }
        if (hours < 0) { hours = 0; mins = 0; secs = 0 }
        return { hours, mins, secs }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const stats = [
    { value: '28,000', label: 'Capacity', icon: '🏟️' },
    { value: '12', label: 'Food Courts', icon: '🍕' },
    { value: '4', label: 'Entry Gates', icon: '🚪' },
    { value: 'Live', label: 'Tracking', icon: '📡' },
  ]

  return (
    <section className="hero" id="hero">
      {/* Animated background particles */}
      <div className="hero-particles" aria-hidden="true">
        {particles.map((p, i) => (
          <div
            key={i}
            className="particle"
            style={p}
          />
        ))}
      </div>

      <div className="hero-content container">
        <div className="hero-badge animate-fadeInUp">
          <span className="badge badge-live">Live Event</span>
          <span className="badge badge-info">Season 2026</span>
        </div>

        <h1 className="hero-title animate-fadeInUp delay-1">
          Experience Cricket
          <br />
          <span className="gradient-text">Like Never Before</span>
        </h1>

        <p className="hero-subtitle animate-fadeInUp delay-2">
          Real-time crowd intelligence, express ordering, and smart navigation —
          all in one seamless stadium experience at APL Rajkot.
        </p>

        <div className="hero-actions animate-fadeInUp delay-3">
          <a href="#order" className="btn btn-primary btn-lg">
            <span>🎫</span> Express Order
          </a>
          <a href="#crowd-map" className="btn btn-secondary btn-lg">
            <span>📊</span> View Crowd Map
          </a>
        </div>

        {/* Countdown */}
        <div className="hero-countdown animate-fadeInUp delay-4">
          <span className="countdown-label">Next Match Starts In</span>
          <div className="countdown-timer">
            <div className="countdown-unit">
              <span className="countdown-value">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="countdown-tag">Hours</span>
            </div>
            <span className="countdown-sep">:</span>
            <div className="countdown-unit">
              <span className="countdown-value">{String(timeLeft.mins).padStart(2, '0')}</span>
              <span className="countdown-tag">Mins</span>
            </div>
            <span className="countdown-sep">:</span>
            <div className="countdown-unit">
              <span className="countdown-value">{String(timeLeft.secs).padStart(2, '0')}</span>
              <span className="countdown-tag">Secs</span>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="hero-stats animate-fadeInUp delay-5">
          {stats.map((stat, i) => (
            <div key={i} className="hero-stat">
              <span className="stat-icon">{stat.icon}</span>
              <div>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}
