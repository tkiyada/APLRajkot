import { useState, useEffect } from 'react'
import './CrowdHeatmap.css'

const ZONES = [
  { id: 'north', name: 'North Stand', x: 50, y: 12, capacity: 7000, current: 5800, gates: ['Gate A'] },
  { id: 'south', name: 'South Stand', x: 50, y: 88, capacity: 7000, current: 4200, gates: ['Gate B'] },
  { id: 'east', name: 'East Pavilion', x: 88, y: 50, capacity: 6000, current: 5100, gates: ['Gate C'] },
  { id: 'west', name: 'West Pavilion', x: 12, y: 50, capacity: 5000, current: 2800, gates: ['Gate D'] },
  { id: 'vip-n', name: 'VIP North', x: 35, y: 22, capacity: 1500, current: 1350, gates: ['Gate A'] },
  { id: 'vip-s', name: 'VIP South', x: 65, y: 78, capacity: 1500, current: 900, gates: ['Gate B'] },
]

function getDensityColor(ratio) {
  if (ratio >= 0.9) return { bg: 'rgba(239, 68, 68, 0.6)', border: '#ef4444', label: 'Critical' }
  if (ratio >= 0.7) return { bg: 'rgba(245, 158, 11, 0.5)', border: '#f59e0b', label: 'High' }
  if (ratio >= 0.5) return { bg: 'rgba(99, 102, 241, 0.4)', border: '#818cf8', label: 'Moderate' }
  return { bg: 'rgba(16, 185, 129, 0.35)', border: '#10b981', label: 'Low' }
}

export default function CrowdHeatmap() {
  const [zones, setZones] = useState(ZONES)
  const [selectedZone, setSelectedZone] = useState(null)
  const totalAttendees = zones.reduce((sum, z) => sum + z.current, 0)

  // Simulate crowd movement
  useEffect(() => {
    const interval = setInterval(() => {
      setZones(prev => prev.map(zone => ({
        ...zone,
        current: Math.max(
          0,
          Math.min(zone.capacity, zone.current + Math.floor((Math.random() - 0.45) * 80))
        ),
      })))
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const totalCapacity = zones.reduce((sum, z) => sum + z.capacity, 0)

  return (
    <section className="crowd-heatmap" id="crowd-map">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Real-Time Intelligence</span>
          <h2 className="section-title">
            Crowd <span className="gradient-text">Density Map</span>
          </h2>
          <p className="section-subtitle">
            Live crowd tracking across all stadium zones for smarter navigation
          </p>
        </div>

        {/* Overall Stats */}
        <div className="crowd-overview">
          <div className="overview-stat">
            <span className="overview-value gradient-text">{totalAttendees.toLocaleString()}</span>
            <span className="overview-label">Current Attendance</span>
          </div>
          <div className="overview-divider" />
          <div className="overview-stat">
            <span className="overview-value">{totalCapacity.toLocaleString()}</span>
            <span className="overview-label">Total Capacity</span>
          </div>
          <div className="overview-divider" />
          <div className="overview-stat">
            <span className="overview-value" style={{ color: '#10b981' }}>
              {Math.round((totalAttendees / totalCapacity) * 100)}%
            </span>
            <span className="overview-label">Occupancy</span>
          </div>
        </div>

        <div className="heatmap-layout">
          {/* Stadium Visualization */}
          <div className="stadium-map">
            <div className="stadium-container">
              {/* Stadium oval */}
              <div className="stadium-oval">
                <div className="stadium-pitch">
                  <div className="pitch-strip" />
                </div>

                {/* Zone markers */}
                {zones.map(zone => {
                  const ratio = zone.current / zone.capacity
                  const density = getDensityColor(ratio)
                  return (
                    <button
                      key={zone.id}
                      className={`zone-marker ${selectedZone?.id === zone.id ? 'zone-selected' : ''}`}
                      style={{
                        left: `${zone.x}%`,
                        top: `${zone.y}%`,
                        background: density.bg,
                        borderColor: density.border,
                        '--pulse-color': density.border,
                      }}
                      onClick={() => setSelectedZone(zone)}
                      id={`zone-${zone.id}`}
                      aria-label={`${zone.name}: ${Math.round(ratio * 100)}% full`}
                    >
                      <span className="zone-pct">{Math.round(ratio * 100)}%</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="heatmap-legend">
              <div className="legend-item"><span className="legend-dot" style={{ background: '#10b981' }} /> Low</div>
              <div className="legend-item"><span className="legend-dot" style={{ background: '#818cf8' }} /> Moderate</div>
              <div className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }} /> High</div>
              <div className="legend-item"><span className="legend-dot" style={{ background: '#ef4444' }} /> Critical</div>
            </div>
          </div>

          {/* Zone Details Panel */}
          <div className="zone-panel">
            <h3 className="panel-title">Zone Details</h3>
            {selectedZone ? (
              <div className="zone-detail-card animate-fadeIn">
                <h4 className="zone-name">{selectedZone.name}</h4>
                <div className="zone-stats">
                  <div className="zone-stat-row">
                    <span className="zone-stat-label">Occupancy</span>
                    <span className="zone-stat-value">
                      {selectedZone.current.toLocaleString()} / {selectedZone.capacity.toLocaleString()}
                    </span>
                  </div>
                  <div className="zone-progress">
                    <div
                      className="zone-progress-fill"
                      style={{
                        width: `${(selectedZone.current / selectedZone.capacity) * 100}%`,
                        background: getDensityColor(selectedZone.current / selectedZone.capacity).border,
                      }}
                    />
                  </div>
                  <div className="zone-stat-row">
                    <span className="zone-stat-label">Density</span>
                    <span className="zone-stat-value" style={{
                      color: getDensityColor(selectedZone.current / selectedZone.capacity).border
                    }}>
                      {getDensityColor(selectedZone.current / selectedZone.capacity).label}
                    </span>
                  </div>
                  <div className="zone-stat-row">
                    <span className="zone-stat-label">Entry Gate</span>
                    <span className="zone-stat-value">{selectedZone.gates.join(', ')}</span>
                  </div>
                </div>
                <div className="zone-recommendation">
                  {selectedZone.current / selectedZone.capacity >= 0.8 ? (
                    <p className="rec-warning">⚠️ High density detected. Consider nearby zones for better comfort.</p>
                  ) : (
                    <p className="rec-success">✅ Comfortable density. Good time to visit this section.</p>
                  )}
                </div>
              </div>
            ) : (
              <div className="zone-placeholder">
                <span className="placeholder-icon">👆</span>
                <p>Select a zone on the map to see detailed crowd information</p>
              </div>
            )}

            {/* Quick Zone List */}
            <div className="zone-list">
              {zones.map(zone => {
                const ratio = zone.current / zone.capacity
                const density = getDensityColor(ratio)
                return (
                  <button
                    key={zone.id}
                    className={`zone-list-item ${selectedZone?.id === zone.id ? 'active' : ''}`}
                    onClick={() => setSelectedZone(zone)}
                  >
                    <span className="zone-list-dot" style={{ background: density.border }} />
                    <span className="zone-list-name">{zone.name}</span>
                    <span className="zone-list-pct" style={{ color: density.border }}>
                      {Math.round(ratio * 100)}%
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
