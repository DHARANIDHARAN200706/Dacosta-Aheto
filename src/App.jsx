import { useState, useEffect, useRef } from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import { motion } from 'framer-motion'
import Lenis from '@studio-freight/lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollPortraitWall from './components/ui/ScrollPortraitWall'
import { Interactive3D } from './components/Interactive3D'
import About from './components/About'
import Team from './components/Team'
import Vision from './components/Vision'
import Foundation from './components/Foundation'
import STEAM from './components/STEAM'
import Sponsorship from './components/Sponsorship'
import Impact from './components/Impact'
import SuccessStories from './components/SuccessStories'
import Gallery from './components/Gallery'
import Blog from './components/Blog'
import TextScrollAnimation from './components/ui/TextScrollAnimation'
import Volunteer from './components/Volunteer'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { MouseFollowingEyes } from './components/ui/MouseFollowingEyes'
import './App.css'

// Premium Custom Cursor Component
const CustomCursor = () => {
  const cursorRef = useRef(null)
  const cursorDotRef = useRef(null)

  useEffect(() => {
    const onMouseMove = (e) => {
      const { clientX, clientY } = e
      
      // Request animation frame for smooth cursor tracking
      requestAnimationFrame(() => {
        if (cursorRef.current && cursorDotRef.current) {
          // Slow following ring
          cursorRef.current.animate({
            left: `${clientX}px`,
            top: `${clientY}px`
          }, { duration: 500, fill: "forwards" })
          
          // Instant dot
          cursorDotRef.current.style.left = `${clientX}px`
          cursorDotRef.current.style.top = `${clientY}px`
        }
      })
    }

    const onMouseOver = (e) => {
      if (cursorRef.current) {
        if (e.target.tagName.toLowerCase() === 'a' || 
            e.target.tagName.toLowerCase() === 'button' ||
            e.target.closest('button') ||
            e.target.closest('a')) {
          cursorRef.current.classList.add('cursor-hover')
        } else {
          cursorRef.current.classList.remove('cursor-hover')
        }
      }
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseover', onMouseOver)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseover', onMouseOver)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor-ring hidden-mobile"></div>
      <div ref={cursorDotRef} className="custom-cursor-dot hidden-mobile"></div>
    </>
  )
}

function App() {
  const [darkMode, setDarkMode] = useState(false)

  // Initialize Smooth Scrolling (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Custom easing for premium feel
      direction: 'vertical', // vertical, horizontal
      gestureDirection: 'vertical', // vertical, horizontal, both
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    return () => {
      lenis.destroy()
    }
  }, [darkMode])

  const toggleDarkMode = () => setDarkMode(!darkMode)

  return (
    <Router>
      <div className="app-container">
        <CustomCursor />
        <MouseFollowingEyes />
        <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
        <main>
          <Hero />
          <ScrollPortraitWall />
          <Interactive3D />
          <Vision />
          <Foundation />
          <About />
          <Team />
          <Sponsorship />
          <Volunteer />
          
          {/* Below are the other sections, slightly enhanced via CSS later */}
          <STEAM />
          <Impact />
          <SuccessStories />
          <Gallery />
          <Blog />
          <TextScrollAnimation />
          <Contact />
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
