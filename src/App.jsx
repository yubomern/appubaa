import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Todos from './pages/Todos'
import About from './pages/About'
import CardSection from './components/CardSection'
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<CardSection />} />
        <Route path="/todos" element={<Todos />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}

export default App
