import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LiveMatch from './components/LiveMatch'
import CrowdHeatmap from './components/CrowdHeatmap'
import SmartQueues from './components/SmartQueues'
import ExpressOrder from './components/ExpressOrder'
import VenueMap from './components/VenueMap'
import Footer from './components/Footer'
import './App.css'

function HomePage() {
  return (
    <>
      <Hero />
      <LiveMatch />
      <CrowdHeatmap />
      <SmartQueues />
      <ExpressOrder />
      <VenueMap />
    </>
  )
}

function App() {
  return (
    <div className="app">
      <div className="ambient-glow ambient-glow-1" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-2" aria-hidden="true" />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
