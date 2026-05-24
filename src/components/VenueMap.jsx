import { useState } from 'react'
import './VenueMap.css'

const FACILITIES = [
  // Gates
  { id: 'gate-a', name: 'Gate A (North)', type: 'gate', x: 50, y: 5, desc: 'Main entrance — North Stand access', icon: '🚪', status: 'open' },
  { id: 'gate-b', name: 'Gate B (South)', type: 'gate', x: 50, y: 95, desc: 'South Stand & parking access', icon: '🚪', status: 'open' },
  { id: 'gate-c', name: 'Gate C (East)', type: 'gate', x: 95, y: 50, desc: 'East Pavilion & VIP entry', icon: '🚪', status: 'open' },
  { id: 'gate-d', name: 'Gate D (West)', type: 'gate', x: 5, y: 50, desc: 'West Pavilion & family zone', icon: '🚪', status: 'open' },
  // Food
  { id: 'food-1', name: 'Stadium Bites', type: 'food', x: 30, y: 18, desc: 'Fast food & Indian snacks — burgers, samosa, fries', icon: '🍔', status: 'open' },
  { id: 'food-2', name: 'Curry Corner', type: 'food', x: 78, y: 33, desc: 'Full meals & thali — biryani, dal, roti', icon: '🍛', status: 'open' },
  { id: 'food-3', name: 'Pizza Station', type: 'food', x: 38, y: 82, desc: 'Pizza, pasta & Italian favourites', icon: '🍕', status: 'open' },
  { id: 'food-4', name: 'Chai & Snacks', type: 'food', x: 15, y: 58, desc: 'Tea, coffee, kulhad chai & light bites', icon: '☕', status: 'open' },
  { id: 'food-5', name: 'Juice Bar', type: 'food', x: 72, y: 72, desc: 'Fresh fruit juices, smoothies & lassi', icon: '🥤', status: 'open' },
  { id: 'food-6', name: 'Ice Cream Parlour', type: 'food', x: 22, y: 35, desc: 'Kulfi, sundaes & frozen treats', icon: '🍦', status: 'open' },
  // Restrooms
  { id: 'rest-1', name: 'Restroom Block A', type: 'restroom', x: 35, y: 12, desc: 'Near Gate A — North Stand, 20 stalls', icon: '🚻', status: 'open' },
  { id: 'rest-2', name: 'Restroom Block B', type: 'restroom', x: 62, y: 88, desc: 'Near Gate B — South Stand, 18 stalls', icon: '🚻', status: 'open' },
  { id: 'rest-3', name: 'Restroom Block C', type: 'restroom', x: 88, y: 42, desc: 'East Pavilion level 1, 15 stalls', icon: '🚻', status: 'open' },
  { id: 'rest-4', name: 'Restroom Block D', type: 'restroom', x: 12, y: 42, desc: 'West Pavilion ground level, 12 stalls', icon: '🚻', status: 'open' },
  // Medical
  { id: 'med-1', name: 'First Aid Center', type: 'medical', x: 50, y: 50, desc: '24/7 medical assistance — doctors & paramedics', icon: '🏥', status: 'open' },
  { id: 'med-2', name: 'Pharmacy Kiosk', type: 'medical', x: 65, y: 15, desc: 'OTC medicines, band-aids & basic supplies', icon: '💊', status: 'open' },
  // Shops
  { id: 'merch-1', name: 'Fan Merchandise', type: 'shop', x: 25, y: 40, desc: 'Official team jerseys, caps & memorabilia', icon: '👕', status: 'open' },
  { id: 'merch-2', name: 'Souvenir Corner', type: 'shop', x: 75, y: 60, desc: 'Match-day souvenirs, signed bats & keychains', icon: '🎁', status: 'open' },
  // Services
  { id: 'atm-1', name: 'ATM Booth', type: 'services', x: 40, y: 8, desc: 'SBI & HDFC ATMs — cash withdrawal', icon: '🏧', status: 'open' },
  { id: 'atm-2', name: 'ATM Booth (South)', type: 'services', x: 58, y: 92, desc: 'ICICI & Axis ATMs — near Gate B', icon: '🏧', status: 'open' },
  { id: 'info', name: 'Info Desk', type: 'services', x: 45, y: 15, desc: 'General queries, lost tickets & seat help', icon: 'ℹ️', status: 'open' },
  { id: 'lost', name: 'Lost & Found', type: 'services', x: 55, y: 85, desc: 'Report or collect lost items', icon: '📦', status: 'open' },
  { id: 'security', name: 'Security Office', type: 'services', x: 8, y: 30, desc: 'Emergency contact & incident reporting', icon: '🛡️', status: 'open' },
  { id: 'prayer', name: 'Prayer Room', type: 'services', x: 92, y: 65, desc: 'Multi-faith prayer & meditation space', icon: '🕌', status: 'open' },
  { id: 'charge', name: 'Phone Charging', type: 'services', x: 82, y: 22, desc: 'Free USB & wireless charging stations', icon: '🔌', status: 'open' },
  // Accessibility
  { id: 'wheelchair', name: 'Wheelchair Access', type: 'accessibility', x: 48, y: 28, desc: 'Ramp access, reserved seating & assistance', icon: '♿', status: 'open' },
  { id: 'kids', name: 'Kids Play Zone', type: 'accessibility', x: 18, y: 72, desc: 'Safe play area for children under 12', icon: '🧒', status: 'open' },
  { id: 'nursing', name: 'Baby Care Room', type: 'accessibility', x: 32, y: 70, desc: 'Private nursing room with changing station', icon: '👶', status: 'open' },
  // Parking
  { id: 'parking-1', name: 'Parking A (Cars)', type: 'parking', x: 42, y: 98, desc: '1200 car slots — covered parking', icon: '🅿️', status: 'open' },
  { id: 'parking-2', name: 'Parking B (Bikes)', type: 'parking', x: 58, y: 98, desc: '800 two-wheeler slots — near Gate B', icon: '🏍️', status: 'open' },
  { id: 'ev', name: 'EV Charging', type: 'parking', x: 35, y: 95, desc: '8 EV charging stations — Type 2 & CCS', icon: '⚡', status: 'open' },
  // Drinking Water
  { id: 'water-1', name: 'Water Station N', type: 'services', x: 42, y: 22, desc: 'Free RO drinking water — North Stand', icon: '💧', status: 'open' },
  { id: 'water-2', name: 'Water Station S', type: 'services', x: 55, y: 78, desc: 'Free RO drinking water — South Stand', icon: '💧', status: 'open' },
]

const FILTER_OPTIONS = [
  { key: 'all', label: 'All', icon: '📍', count: FACILITIES.length },
  { key: 'gate', label: 'Gates', icon: '🚪' },
  { key: 'food', label: 'Food', icon: '🍽️' },
  { key: 'restroom', label: 'Restrooms', icon: '🚻' },
  { key: 'medical', label: 'Medical', icon: '🏥' },
  { key: 'shop', label: 'Shops', icon: '👕' },
  { key: 'services', label: 'Services', icon: '🛎️' },
  { key: 'accessibility', label: 'Access', icon: '♿' },
  { key: 'parking', label: 'Parking', icon: '🅿️' },
]

export default function VenueMap() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = FACILITIES.filter(f => {
    const matchesFilter = filter === 'all' || f.type === filter
    const matchesSearch = !searchQuery || f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.desc.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const categoryCounts = FILTER_OPTIONS.map(opt => ({
    ...opt,
    count: opt.key === 'all' ? FACILITIES.length : FACILITIES.filter(f => f.type === opt.key).length,
  }))

  return (
    <section className="venue-map" id="venue">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Navigation</span>
          <h2 className="section-title">
            Venue <span className="gradient-text">Wayfinder</span>
          </h2>
          <p className="section-subtitle">
            Find gates, food courts, restrooms, ATMs, charging stations & {FACILITIES.length}+ facilities
          </p>
        </div>

        {/* Search */}
        <div className="venue-search-wrap">
          <input
            type="text"
            className="venue-search"
            placeholder="🔍  Search facilities (e.g., ATM, restroom, pizza...)"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            id="venue-search"
          />
        </div>

        {/* Facility Filters */}
        <div className="venue-filters">
          {categoryCounts.map(f => (
            <button
              key={f.key}
              className={`filter-btn ${filter === f.key ? 'active' : ''}`}
              onClick={() => setFilter(f.key)}
              id={`venue-filter-${f.key}`}
            >
              <span>{f.icon}</span> {f.label}
              <span className="filter-count">{f.count}</span>
            </button>
          ))}
        </div>

        <div className="venue-layout">
          {/* Map */}
          <div className="venue-map-container glass-card">
            <div className="map-canvas">
              <div className="map-stadium">
                <div className="map-pitch">
                  <span className="pitch-label">Playing Field</span>
                </div>
              </div>

              {filtered.map(f => (
                <button
                  key={f.id}
                  className={`facility-marker ${selected?.id === f.id ? 'marker-selected' : ''}`}
                  style={{ left: `${f.x}%`, top: `${f.y}%` }}
                  onClick={() => setSelected(f)}
                  id={`facility-${f.id}`}
                  aria-label={f.name}
                >
                  <span className="marker-icon">{f.icon}</span>
                  <span className="marker-label">{f.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Facility Panel */}
          <div className="facility-panel">
            {selected ? (
              <div className="facility-detail glass-card animate-fadeIn">
                <span className="facility-detail-icon">{selected.icon}</span>
                <h3 className="facility-detail-name">{selected.name}</h3>
                <p className="facility-detail-desc">{selected.desc}</p>
                <div className="facility-detail-tags">
                  <span className="badge badge-info">{selected.type}</span>
                  <span className="badge badge-success">
                    {selected.status === 'open' ? '✓ Open' : '✗ Closed'}
                  </span>
                </div>
                <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem', width: '100%' }}>
                  Navigate Here
                </button>
              </div>
            ) : (
              <div className="facility-detail glass-card">
                <div className="zone-placeholder">
                  <span className="placeholder-icon">📍</span>
                  <p>Tap a facility on the map</p>
                </div>
              </div>
            )}

            <div className="facility-list">
              {filtered.map(f => (
                <button
                  key={f.id}
                  className={`facility-list-item ${selected?.id === f.id ? 'active' : ''}`}
                  onClick={() => setSelected(f)}
                >
                  <span className="fl-icon">{f.icon}</span>
                  <div className="fl-info">
                    <span className="fl-name">{f.name}</span>
                    <span className="fl-desc">{f.desc}</span>
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="no-results">
                  <span>🔍</span>
                  <p>No facilities match your search</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
