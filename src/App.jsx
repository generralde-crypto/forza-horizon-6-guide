import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Guides from './pages/Guides'
import MapGuide from './pages/MapGuide'
import Codes from './pages/Codes'
import Bugs from './pages/Bugs'
import Beginners from './pages/Beginners'
import FAQ from './pages/FAQ'
import InteractiveMap from './pages/InteractiveMap'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/map" element={<MapGuide />} />
        <Route path="/interactive-map" element={<InteractiveMap />} />
        <Route path="/codes" element={<Codes />} />
        <Route path="/bugs" element={<Bugs />} />
        <Route path="/beginners" element={<Beginners />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </Layout>
  )
}
