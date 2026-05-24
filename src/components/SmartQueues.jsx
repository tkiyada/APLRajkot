import { useState, useEffect } from 'react'
import './SmartQueues.css'

const QUEUE_DATA = [
  { id: 'food-1', name: 'Stadium Bites', type: 'food', zone: 'North Stand', wait: 8, trend: 'decreasing', icon: '🍔' },
  { id: 'food-2', name: 'Curry Corner', type: 'food', zone: 'East Pavilion', wait: 14, trend: 'increasing', icon: '🍛' },
  { id: 'food-3', name: 'Pizza Station', type: 'food', zone: 'South Stand', wait: 5, trend: 'stable', icon: '🍕' },
  { id: 'food-4', name: 'Chai & Snacks', type: 'food', zone: 'West Pavilion', wait: 3, trend: 'decreasing', icon: '☕' },
  { id: 'rest-1', name: 'Restroom A', type: 'restroom', zone: 'North Stand', wait: 6, trend: 'increasing', icon: '🚻' },
  { id: 'rest-2', name: 'Restroom B', type: 'restroom', zone: 'South Stand', wait: 2, trend: 'stable', icon: '🚻' },
  { id: 'rest-3', name: 'Restroom C', type: 'restroom', zone: 'East Pavilion', wait: 10, trend: 'increasing', icon: '🚻' },
  { id: 'merch-1', name: 'Fan Store', type: 'merchandise', zone: 'Gate A', wait: 12, trend: 'stable', icon: '👕' },
  { id: 'entry-1', name: 'Gate A Entry', type: 'entry', zone: 'North', wait: 7, trend: 'decreasing', icon: '🚪' },
  { id: 'entry-2', name: 'Gate B Entry', type: 'entry', zone: 'South', wait: 15, trend: 'increasing', icon: '🚪' },
]

function getWaitColor(mins) {
  if (mins <= 5) return '#10b981'
  if (mins <= 10) return '#f59e0b'
  return '#ef4444'
}

function getTrendIcon(trend) {
  if (trend === 'increasing') return '📈'
  if (trend === 'decreasing') return '📉'
  return '➡️'
}

export default function SmartQueues() {
  const [filter, setFilter] = useState('all')
  const [queues, setQueues] = useState(QUEUE_DATA)

  // Simulate wait time changes
  useEffect(() => {
    const interval = setInterval(() => {
      setQueues(prev => prev.map(q => ({
        ...q,
        wait: Math.max(1, q.wait + Math.floor((Math.random() - 0.5) * 4)),
        trend: Math.random() > 0.7
          ? ['increasing', 'decreasing', 'stable'][Math.floor(Math.random() * 3)]
          : q.trend,
      })))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const filters = [
    { key: 'all', label: 'All', icon: '📋' },
    { key: 'food', label: 'Food', icon: '🍽️' },
    { key: 'restroom', label: 'Restrooms', icon: '🚻' },
    { key: 'entry', label: 'Entry', icon: '🚪' },
    { key: 'merchandise', label: 'Merch', icon: '👕' },
  ]

  const filtered = filter === 'all' ? queues : queues.filter(q => q.type === filter)
  const avgWait = Math.round(queues.reduce((s, q) => s + q.wait, 0) / queues.length)
  const shortestQueue = [...queues].sort((a, b) => a.wait - b.wait)[0]

  return (
    <section className="smart-queues" id="queues">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Queue Intelligence</span>
          <h2 className="section-title">
            Smart <span className="gradient-text">Queue Tracker</span>
          </h2>
          <p className="section-subtitle">
            Real-time wait times so you never miss a moment of the action
          </p>
        </div>

        {/* Quick Insights */}
        <div className="queue-insights">
          <div className="insight-card glass-card">
            <span className="insight-icon">⏱️</span>
            <div>
              <span className="insight-value">{avgWait} min</span>
              <span className="insight-label">Avg Wait Time</span>
            </div>
          </div>
          <div className="insight-card glass-card" style={{ borderColor: 'rgba(16, 185, 129, 0.3)' }}>
            <span className="insight-icon">🏃</span>
            <div>
              <span className="insight-value" style={{ color: '#10b981' }}>{shortestQueue?.name}</span>
              <span className="insight-label">Shortest Queue ({shortestQueue?.wait} min)</span>
            </div>
          </div>
          <div className="insight-card glass-card">
            <span className="insight-icon">📊</span>
            <div>
              <span className="insight-value">{queues.filter(q => q.wait <= 5).length}</span>
              <span className="insight-label">Under 5 Min Wait</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="queue-filters">
          {filters.map(f => (
            <button
              key={f.key}
              className={`filter-btn ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
              id={`filter-${f.key}`}
            >
              <span>{f.icon}</span> {f.label}
            </button>
          ))}
        </div>

        {/* Queue Grid */}
        <div className="queue-grid">
          {filtered.map((q, i) => (
            <div
              key={q.id}
              className="queue-card glass-card"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="queue-card-header">
                <span className="queue-icon">{q.icon}</span>
                <div className="queue-info">
                  <h4 className="queue-name">{q.name}</h4>
                  <span className="queue-zone">{q.zone}</span>
                </div>
                <span className="queue-trend" title={q.trend}>{getTrendIcon(q.trend)}</span>
              </div>

              <div className="queue-wait-display">
                <span className="queue-wait-value" style={{ color: getWaitColor(q.wait) }}>
                  {q.wait}
                </span>
                <span className="queue-wait-unit">min wait</span>
              </div>

              <div className="queue-bar">
                <div
                  className="queue-bar-fill"
                  style={{
                    width: `${Math.min(100, (q.wait / 20) * 100)}%`,
                    background: getWaitColor(q.wait),
                  }}
                />
              </div>

              <div className="queue-footer">
                <span className={`queue-status ${q.wait <= 5 ? 'status-good' : q.wait <= 10 ? 'status-moderate' : 'status-busy'}`}>
                  {q.wait <= 5 ? '✓ Short wait' : q.wait <= 10 ? '~ Moderate' : '! Busy'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
