
import { Routes, Route } from 'react-router-dom'
import { useRef, useState } from 'react'
import { FaMusic, FaPause } from 'react-icons/fa'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import About from './pages/About'
import Story from './pages/Story'
import Experience from './pages/Experience'
import Contact from './pages/Contact'
import './App.css'

function App() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggleMusic = async () => {
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setPlaying(true)
      } catch (error) {
        console.log('Music could not be played:', error)
      }
    }
  }

  return (
    <>
      <Navbar />

      <audio
        ref={audioRef}
        src="/christmas-music.mp3"
        loop
      />

      <button className="music-button" onClick={toggleMusic}>
        {playing ? <FaPause /> : <FaMusic />}
        {playing ? 'Pause Music' : 'Play Music'}
      </button>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/story" element={<Story />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
