import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import StatsBar from './components/StatsBar/StatsBar'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Projects />
      <Skills />
      <Footer />
    </div>
  )
}

export default App
