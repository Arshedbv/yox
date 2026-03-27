import { Routes, Route } from 'react-router-dom'
import HeroSection from './components/HeroSection'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HeroSection />} />
    </Routes>
  )
}

export default App