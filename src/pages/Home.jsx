
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const updateCountdown = () => {
      const christmas = new Date('December 25, 2026 00:00:00')
      const now = new Date()
      const difference = christmas - now

      if (difference <= 0) return

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      })
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="home">

      <div className="christmas-background">
        <div className="color-glow glow-one"></div>
        <div className="color-glow glow-two"></div>
        <div className="color-glow glow-three"></div>

        {Array.from({ length: 35 }).map((_, i) => (
          <span
            className="snow-particle"
            key={i}
            style={{
              left: `${(i * 29) % 100}%`,
              animationDelay: `${(i % 9) * 0.8}s`,
              animationDuration: `${7 + (i % 6)}s`
            }}
          >
            {i % 2 === 0 ? '❄' : '❅'}
          </span>
        ))}

        {Array.from({ length: 18 }).map((_, i) => (
          <span
            className="star-particle"
            key={`star-${i}`}
            style={{
              left: `${(i * 43) % 100}%`,
              top: `${(i * 31) % 95}%`,
              animationDelay: `${(i % 6) * 0.5}s`
            }}
          >
            ✦
          </span>
        ))}
      </div>

     
      <div className="flying-santa">
        <svg viewBox="0 0 460 180" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#754326" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M65 65 Q40 35 30 55 M42 43 L28 25 M42 43 L55 23" />
            <path d="M105 65 Q120 40 135 48 M125 47 L135 25 M125 47 L112 28" />
          </g>

          <g fill="#a96b3d">
            <ellipse cx="75" cy="85" rx="39" ry="25" />
            <circle cx="115" cy="61" r="22" />
            <ellipse cx="133" cy="72" rx="13" ry="9" />
          </g>

          <circle cx="121" cy="56" r="3" fill="#222" />
          <circle cx="140" cy="73" r="6" fill="#d71935" />

          <g stroke="#754326" strokeWidth="5" strokeLinecap="round" fill="none">
            <path d="M55 103 L48 143 M85 105 L90 143" />
          </g>

          <path d="M150 82 Q190 85 225 105" stroke="#d8b66b" strokeWidth="3" fill="none" />

          <path d="M210 100 Q270 125 365 100 L345 135 Q275 157 220 125 Z" fill="#a52a36" />
          <path d="M205 137 Q275 165 370 130" stroke="#d6ad57" strokeWidth="7" fill="none" />
          <path d="M220 95 L365 95" stroke="#d6ad57" strokeWidth="5" />

          <path d="M270 95 Q265 65 290 58 Q320 55 325 96 Z" fill="#bd243b" />
          <circle cx="294" cy="49" r="23" fill="#f2c39c" />

          <path d="M273 44 Q270 10 308 25 L316 42 Z" fill="#bd243b" />
          <path d="M273 42 Q290 32 315 42" stroke="white" strokeWidth="9" fill="none" />
          <circle cx="313" cy="25" r="8" fill="white" />

          <path d="M278 55 Q295 70 312 54" fill="white" />
          <circle cx="287" cy="48" r="2.5" fill="#222" />
          <circle cx="301" cy="48" r="2.5" fill="#222" />

          <path d="M273 88 L322 88" stroke="#d6ad57" strokeWidth="6" />
          <rect x="294" y="82" width="10" height="12" rx="2" fill="#f5d77b" />

          <rect x="335" y="65" width="25" height="25" rx="3" fill="#1c8c61" />
          <path d="M347 65 V90 M335 77 H360" stroke="#f4d17b" strokeWidth="4" />

          <g fill="#f7d878">
            <path d="M185 40 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z" />
            <path d="M395 55 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" />
          </g>
        </svg>
      </div>

    
      <div className="christmas-tree">
        <div className="tree-star">★</div>

        <div className="tree-shape">
          <div className="tree-layer layer-one"></div>
          <div className="tree-layer layer-two"></div>
          <div className="tree-layer layer-three"></div>
          <div className="tree-trunk"></div>

          <span className="light light-one">●</span>
          <span className="light light-two">●</span>
          <span className="light light-three">●</span>
          <span className="light light-four">●</span>
          <span className="light light-five">●</span>
          <span className="light light-six">●</span>
        </div>

        <div className="tree-gifts">
          <span>🎁</span>
          <span>🎁</span>
          <span>🎀</span>
        </div>
      </div>

      
      <section className="hero-content">

        <p className="welcome-text">
          ✨ WELCOME TO CHRISTMAS WONDERLAND ✨
        </p>

        <h1 className="animated-heading">
          A Magical Christmas Awaits
        </h1>

        <p className="hero-description">
          Experience the joy, magic and beautiful moments of Christmas.
          Let the festive season fill your heart with happiness!
        </p>

        <div className="hero-buttons">
          <Link to="/about" className="explore-btn">
            Explore Christmas
          </Link>

          <Link to="/story" className="story-btn">
            Discover Story
          </Link>
        </div>

        <div className="countdown">
          <h2>🎄 Christmas Countdown 🎄</h2>

          <div className="countdown-items">
            <div>
              <strong>{timeLeft.days}</strong>
              <span>Days</span>
            </div>

            <div>
              <strong>{timeLeft.hours}</strong>
              <span>Hours</span>
            </div>

            <div>
              <strong>{timeLeft.minutes}</strong>
              <span>Minutes</span>
            </div>

            <div>
              <strong>{timeLeft.seconds}</strong>
              <span>Seconds</span>
            </div>
          </div>
        </div>

        <p className="merry-text">
          🎁 Merry Christmas & Happy Holidays! 🎁
        </p>

      </section>
    </div>
  )
}

export default Home
