import { useState, useEffect } from 'react'
import useLiveScore from '../hooks/useLiveScore'
import './LiveMatch.css'

const OVERS_DATA = [8, 12, 6, 14, 10, 18, 7, 15, 9, 22, 11, 6, 13, 8, 16, 4, 10, 12, 7]
const COMMENTARY = [
  { over: '18.3', text: 'FOUR! V. Patel drives through covers, racing to the boundary!', type: 'four' },
  { over: '18.2', text: 'Single to deep mid-wicket. Good running between the wickets.', type: 'run' },
  { over: '18.1', text: 'Dot ball. Tight delivery outside off, left alone.', type: 'dot' },
  { over: '17.6', text: 'WICKET! K. Jadeja caught at long-on! Big wicket for Surat.', type: 'wicket' },
  { over: '17.5', text: 'SIX! Massive hit over long-on! The crowd goes wild!', type: 'six' },
  { over: '17.4', text: 'Two runs. Nudged to leg side, easy two.', type: 'run' },
  { over: '17.3', text: 'FOUR! Sweep shot, perfectly placed behind square.', type: 'four' },
  { over: '17.2', text: 'Wide ball. Down the leg side, an extra run.', type: 'wide' },
  { over: '17.1', text: 'Single. Pushed to mid-off for a quick single.', type: 'run' },
]

const FALL_OF_WICKETS = [
  { wicket: 1, score: 24, over: '3.2', batsman: 'D. Rathod' },
  { wicket: 2, score: 68, over: '8.1', batsman: 'M. Desai' },
  { wicket: 3, score: 112, over: '12.4', batsman: 'S. Joshi' },
  { wicket: 4, score: 156, over: '17.6', batsman: 'K. Jadeja' },
]

const DEFAULT_MOCK_DATA = {
  team1: { name: 'Rajkot Royals', short: 'RR', score: '187', wickets: 4, overs: '18.3', color: '#6366f1', logo: '🦁' },
  team2: { name: 'Surat Strikers', short: 'SS', score: '142', wickets: 6, overs: '15.2', color: '#06b6d4', logo: '⚡' },
  status: 'Rajkot Royals need 46 runs from 28 balls',
  venue: 'APL Stadium, Rajkot',
  matchNo: 'Match 32 • IPL 2026',
  toss: 'Surat Strikers won the toss and elected to bat',
  umpires: 'N. Menon & C. Sharma • TV: A. Dar',
  crr: '10.10',
  rrr: '9.86',
  partnership: { runs: 31, balls: 22, batsman1: 'V. Patel', batsman2: 'R. Sharma' },
  recentBalls: ['4', '1', '0', 'W', '6', '2'],
  lastSixOvers: ['1', 'W', '4', '0', '2', '6', '0', '1', '4', '1', '0', '2', '6', '4', '1', '0', 'W', '1', '2', '0', '4', '6', '1', '0', '2', '1', '0', '4', '1', 'W', '6', '2', '0', '1', '4', '0'],
}

export default function LiveMatch() {
  const [activeTab, setActiveTab] = useState('scorecard')
  const [ballCount, setBallCount] = useState(0)
  const [winProb, setWinProb] = useState(62)

  const { matches, selectedMatch, loading, error, lastUpdated, selectMatch, refresh, scorecards } = useLiveScore()

  // Use live match data if available, otherwise fallback to mock
  const isLive = selectedMatch !== null
  const matchData = isLive ? selectedMatch : DEFAULT_MOCK_DATA

  // For real matches without these details in the free tier API, we merge some mock data to keep UI looking good
  const finalData = isLive ? {
    ...DEFAULT_MOCK_DATA,
    ...matchData,
    partnership: DEFAULT_MOCK_DATA.partnership, // API doesn't provide this easily
    recentBalls: DEFAULT_MOCK_DATA.recentBalls,
    lastSixOvers: DEFAULT_MOCK_DATA.lastSixOvers,
    crr: 'N/A', // We don't calculate this perfectly yet
    rrr: 'N/A',
    toss: 'Toss details unavailable',
    umpires: 'Umpires unavailable'
  } : DEFAULT_MOCK_DATA

  const bowlers = [
    { name: 'A. Khan', overs: '3.3', maidens: 0, runs: 32, wickets: 2, eco: '9.14', active: true },
    { name: 'P. Mehta', overs: '4.0', maidens: 0, runs: 38, wickets: 1, eco: '9.50', active: false },
    { name: 'J. Archer', overs: '4.0', maidens: 1, runs: 28, wickets: 1, eco: '7.00', active: false },
  ]

  const mockScorecard = [
    { name: 'D. Rathod', dismissal: 'c Khan b Mehta', runs: 12, balls: 15, fours: 2, sixes: 0, sr: '80.00' },
    { name: 'M. Desai', dismissal: 'b Archer', runs: 38, balls: 30, fours: 4, sixes: 2, sr: '126.67' },
    { name: 'S. Joshi', dismissal: 'lbw b Khan', runs: 22, balls: 18, fours: 2, sixes: 1, sr: '122.22' },
    { name: 'K. Jadeja', dismissal: 'c Patel b Khan', runs: 3, balls: 5, fours: 0, sixes: 0, sr: '60.00' },
    { name: 'V. Patel *', dismissal: 'not out', runs: 78, balls: 52, fours: 8, sixes: 3, sr: '150.00' },
    { name: 'R. Sharma', dismissal: 'not out', runs: 34, balls: 28, fours: 3, sixes: 1, sr: '121.43' },
  ]

  const liveScorecardData = scorecards[selectedMatch?.id];
  let finalBatting = mockScorecard;
  let finalBowling = bowlers;
  let battingTeamName = finalData.team1.name;

  if (isLive && liveScorecardData && liveScorecardData.scorecard && liveScorecardData.scorecard.length > 0) {
    const currentInning = liveScorecardData.scorecard[liveScorecardData.scorecard.length - 1];
    battingTeamName = currentInning.inning || finalData.team1.name;
    if (currentInning.batting && currentInning.batting.length > 0) {
      finalBatting = currentInning.batting.map(b => ({
        name: b.batsman?.name || b.batsman || 'Unknown',
        dismissal: b['dismissal-text'] || b['dismissal-info'] || b.dismissal || 'not out',
        runs: b.r || b.R || 0,
        balls: b.b || b.B || 0,
        fours: b['4s'] || b.fours || 0,
        sixes: b['6s'] || b.sixes || 0,
        sr: b.sr || b.SR || 0
      }));
    }
    if (currentInning.bowling && currentInning.bowling.length > 0) {
      finalBowling = currentInning.bowling.map(b => ({
        name: b.bowler?.name || b.bowler || 'Unknown',
        overs: b.o || b.O || 0,
        maidens: b.m || b.M || 0,
        runs: b.r || b.R || 0,
        wickets: b.w || b.W || 0,
        eco: b.eco || b.Econ || b.econ || 0,
        active: false
      }));
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setBallCount(prev => (prev + 1) % 6)
      setWinProb(prev => Math.max(30, Math.min(85, prev + Math.floor((Math.random() - 0.45) * 5))))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const getBallClass = (ball) => {
    if (ball === '4') return 'ball-four'
    if (ball === '6') return 'ball-six'
    if (ball === 'W') return 'ball-wicket'
    if (ball === '0') return 'ball-dot'
    return 'ball-run'
  }

  const getCommentaryClass = (type) => {
    const map = { four: 'comm-four', six: 'comm-six', wicket: 'comm-wicket', wide: 'comm-wide', dot: 'comm-dot', run: '' }
    return map[type] || ''
  }

  const maxOver = Math.max(...OVERS_DATA)

  const tabs = [
    { key: 'scorecard', label: 'Scorecard', icon: '📊' },
    { key: 'commentary', label: 'Commentary', icon: '🎙️' },
    { key: 'stats', label: 'Stats', icon: '📈' },
  ]

  return (
    <section className="live-match" id="live-match">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Match Center</span>
          <h2 className="section-title">
            Live <span className="gradient-text">IPL Dashboard</span>
          </h2>
          <p className="section-subtitle">
            Full real-time match experience — every ball, every stat, every moment
          </p>
        </div>

        {/* Live Controls */}
        <div className="live-controls">
          <div className="match-info-bar">
            {isLive ? (
               <span className="badge badge-live">Live</span>
            ) : (
               <span className="badge badge-demo">Demo Mode</span>
            )}
            
            {matches.length > 1 ? (
              <select 
                className="match-selector"
                value={selectedMatch?.id || ''}
                onChange={(e) => selectMatch(e.target.value)}
              >
                {matches.map(m => (
                  <option key={m.id} value={m.id}>{m.team1.short} vs {m.team2.short}</option>
                ))}
              </select>
            ) : (
              <span className="match-info-text">{finalData.matchNo}</span>
            )}
            <span className="match-info-text">{finalData.venue}</span>
          </div>

          <div className="live-status">
            {lastUpdated && <span className="last-updated">Updated: {lastUpdated.toLocaleTimeString()}</span>}
            <button className="refresh-btn" onClick={refresh} disabled={loading}>
              {loading ? '🔄 Refreshing...' : '🔄 Refresh'}
            </button>
          </div>
        </div>

        {error && (
           <div className="api-error-card glass-card">
              <span className="error-icon">⚠️</span>
              <div className="error-content">
                 <h4>Live Score API Error</h4>
                 <p>{error}</p>
                 <p className="error-help">Make sure you added VITE_CRICAPI_KEY to your .env file. Using mock data for now.</p>
              </div>
           </div>
        )}

        {loading && !isLive && !error ? (
          <div className="match-card glass-card skeleton-card">
            <div className="skeleton-pulse">Loading Live Matches...</div>
          </div>
        ) : (
          <div className="match-card glass-card">
            <div className="scoreboard-main">
              {/* Team 1 */}
              <div className="team-block team-batting">
                <div className="team-logo-wrap" style={{ borderColor: finalData.team1.color }}>
                  <span className="team-logo-emoji">{finalData.team1.logo}</span>
                </div>
                <div className="team-score-info">
                  <span className="team-name-full">{finalData.team1.name}</span>
                  <div className="team-score-row">
                    <span className="team-big-score">{finalData.team1.score}<span className="team-wkt">/{finalData.team1.wickets}</span></span>
                    <span className="team-ov">({finalData.team1.overs} ov)</span>
                  </div>
                </div>
              </div>

              {/* Center */}
              <div className="score-center">
                <div className="vs-badge">VS</div>
                <div className="run-rate-pills">
                  <span className="rr-pill">CRR: <strong>{finalData.crr}</strong></span>
                  <span className="rr-pill rr-req">RRR: <strong>{finalData.rrr}</strong></span>
                </div>
              </div>

              {/* Team 2 */}
              <div className="team-block">
                <div className="team-logo-wrap" style={{ borderColor: finalData.team2.color }}>
                  <span className="team-logo-emoji">{finalData.team2.logo}</span>
                </div>
                <div className="team-score-info">
                  <span className="team-name-full">{finalData.team2.name}</span>
                  <div className="team-score-row">
                    <span className="team-big-score">{finalData.team2.score}<span className="team-wkt">/{finalData.team2.wickets}</span></span>
                    <span className="team-ov">({finalData.team2.overs} ov)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Match Status */}
            <div className="match-status">
              <span>{finalData.status}</span>
            </div>

            {/* Win Probability */}
            <div className="win-probability">
              <div className="wp-header">
                <span className="wp-team" style={{ color: finalData.team1.color }}>{finalData.team1.short} {winProb}%</span>
                <span className="wp-label">Win Probability</span>
                <span className="wp-team" style={{ color: finalData.team2.color }}>{finalData.team2.short} {100 - winProb}%</span>
              </div>
              <div className="wp-bar">
                <div className="wp-fill" style={{ width: `${winProb}%`, background: finalData.team1.color }} />
              </div>
            </div>

            {/* Recent Balls + Partnership */}
            <div className="match-quick-info">
              <div className="recent-balls">
                <span className="balls-label">This Over</span>
                <div className="balls-row">
                  {finalData.recentBalls.map((ball, i) => (
                    <span key={i} className={`ball ${getBallClass(ball)} ${i === ballCount ? 'ball-active' : ''}`}>{ball}</span>
                  ))}
                </div>
              </div>
              <div className="partnership-info">
                <span className="partnership-label">Partnership</span>
                <span className="partnership-value">{finalData.partnership.runs} ({finalData.partnership.balls})</span>
                <span className="partnership-names">{finalData.partnership.batsman1} & {finalData.partnership.batsman2}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="match-tabs">
          {tabs.map(t => (
            <button key={t.key} className={`match-tab ${activeTab === t.key ? 'active' : ''}`} onClick={() => setActiveTab(t.key)} id={`tab-${t.key}`}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="tab-content glass-card">
          {activeTab === 'scorecard' && (
            <div className="scorecard-tab animate-fadeIn">
              <div className="sc-section">
                <h4 className="sc-title">🏏 {battingTeamName} — Batting</h4>
                <div className="sc-table">
                  <div className="sc-header"><span>Batter</span><span>Dismissal</span><span>R</span><span>B</span><span>4s</span><span>6s</span><span>SR</span></div>
                  {finalBatting.map((b, i) => (
                    <div key={i} className={`sc-row ${b.dismissal === 'not out' ? 'row-notout' : ''}`}>
                      <span className="sc-name">{b.name}</span>
                      <span className="sc-dismissal">{b.dismissal}</span>
                      <span className="sc-runs">{b.runs}</span>
                      <span>{b.balls}</span>
                      <span>{b.fours}</span>
                      <span>{b.sixes}</span>
                      <span>{b.sr}</span>
                    </div>
                  ))}
                  <div className="sc-extras">
                    <span>Extras</span><span></span><span className="sc-runs">0</span><span colSpan="4">(b 0, lb 0, w 0, nb 0)</span>
                  </div>
                  <div className="sc-total">
                    <span>Total</span><span></span><span className="sc-runs">{finalData.team1.score}/{finalData.team1.wickets}</span><span>({finalData.team1.overs} ov)</span>
                  </div>
                </div>
              </div>

              <div className="sc-section">
                <h4 className="sc-title">🎳 Bowling</h4>
                <div className="sc-table">
                  <div className="sc-header"><span>Bowler</span><span>O</span><span>M</span><span>R</span><span>W</span><span>Eco</span><span></span></div>
                  {finalBowling.map((b, i) => (
                    <div key={i} className={`sc-row ${b.active ? 'row-notout' : ''}`}>
                      <span className="sc-name">{b.name} {b.active ? '🔴' : ''}</span>
                      <span>{b.overs}</span><span>{b.maidens}</span><span>{b.runs}</span>
                      <span className="sc-runs">{b.wickets}</span><span>{b.eco}</span><span></span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sc-section">
                <h4 className="sc-title">📍 Fall of Wickets</h4>
                <div className="fow-row">
                  {FALL_OF_WICKETS.map((f, i) => (
                    <div key={i} className="fow-chip">
                      <span className="fow-score">{f.score}/{f.wicket}</span>
                      <span className="fow-info">{f.batsman} ({f.over} ov)</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'commentary' && (
            <div className="commentary-tab animate-fadeIn">
              <div className="comm-list">
                {COMMENTARY.map((c, i) => (
                  <div key={i} className={`comm-item ${getCommentaryClass(c.type)}`}>
                    <span className="comm-over">{c.over}</span>
                    <p className="comm-text">{c.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="stats-tab animate-fadeIn">
              {/* Manhattan Chart */}
              <div className="stats-section">
                <h4 className="sc-title">📊 Runs Per Over (Manhattan)</h4>
                <div className="manhattan-chart">
                  {OVERS_DATA.map((runs, i) => (
                    <div key={i} className="manhattan-bar-wrap">
                      <span className="manhattan-val">{runs}</span>
                      <div className="manhattan-bar" style={{ height: `${(runs / maxOver) * 100}%` }} />
                      <span className="manhattan-ov">{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Stats */}
              <div className="key-stats-grid">
                <div className="ks-card">
                  <span className="ks-label">Highest Score</span>
                  <span className="ks-value">78* (52)</span>
                  <span className="ks-player">V. Patel</span>
                </div>
                <div className="ks-card">
                  <span className="ks-label">Best Bowling</span>
                  <span className="ks-value">2/32</span>
                  <span className="ks-player">A. Khan</span>
                </div>
                <div className="ks-card">
                  <span className="ks-label">Powerplay Score</span>
                  <span className="ks-value">52/1</span>
                  <span className="ks-player">6 overs</span>
                </div>
                <div className="ks-card">
                  <span className="ks-label">Boundaries</span>
                  <span className="ks-value">22 / 8</span>
                  <span className="ks-player">Fours / Sixes</span>
                </div>
                <div className="ks-card">
                  <span className="ks-label">Dot Ball %</span>
                  <span className="ks-value">32%</span>
                  <span className="ks-player">36 of 111 balls</span>
                </div>
                <div className="ks-card">
                  <span className="ks-label">Last 5 Overs</span>
                  <span className="ks-value">58/2</span>
                  <span className="ks-player">RR: 11.60</span>
                </div>
              </div>

              {/* Toss & Umpires */}
              <div className="match-meta">
                <div className="meta-item"><span className="meta-label">🪙 Toss</span><span>{finalData.toss}</span></div>
                <div className="meta-item"><span className="meta-label">👨‍⚖️ Umpires</span><span>{finalData.umpires}</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
