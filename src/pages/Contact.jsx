
import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import { FaEnvelope, FaPaperPlane, FaHeart } from 'react-icons/fa'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (name.trim() && email.trim() && message.trim()) {
      setSubmitted(true)
      setName('')
      setEmail('')
      setMessage('')
    }
  }

  return (
    <Box className="contact-page">

      <video className="contact-video" autoPlay muted loop playsInline>
        <source src="/contact-video.mp4" type="video/mp4" />
      </video>

      <div className="contact-overlay"></div>

      <div className="contact-snow">
        {Array.from({ length: 35 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 31) % 100}%`,
              animationDelay: `${(i % 7) * 0.6}s`,
              animationDuration: `${5 + (i % 5)}s`
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <Box className="contact-heading">
        <Typography className="contact-small-title">
          ✨ WE WOULD LOVE TO HEAR FROM YOU ✨
        </Typography>

        <Typography className="contact-main-title">
          Contact Us
        </Typography>

        <Typography className="contact-subtitle">
          Share your Christmas wishes and spread happiness!
        </Typography>
      </Box>

      <Box className="contact-content">

        <Box className="contact-info">
          <FaEnvelope className="contact-big-icon" />

          <Typography className="contact-info-title">
            Send Us a Message
          </Typography>

          <Typography className="contact-info-text">
            Christmas is a time for sharing love, kindness and happiness.
            We would be happy to hear your thoughts and wishes.
          </Typography>

          <div className="contact-decoration">🎄 ⭐ 🎁</div>

          <Typography className="contact-love">
            Made with <FaHeart /> Christmas Love
          </Typography>
        </Box>

        <form className="contact-form" onSubmit={handleSubmit}>

          <Typography className="contact-form-title">
            ✉️ Your Christmas Message
          </Typography>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name..."
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setSubmitted(false)
            }}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setSubmitted(false)
            }}
            required
          />

          <label>Message</label>
          <textarea
            placeholder="Write your Christmas message..."
            value={message}
            onChange={(e) => {
              setMessage(e.target.value)
              setSubmitted(false)
            }}
            required
          />

          <button type="submit" className="contact-submit">
            <FaPaperPlane /> Send Message
          </button>

          {submitted && (
            <Box className="success-message">
              <FaHeart />
              <Typography>
                Thank you! Your Christmas wishes are received. 🎄
              </Typography>
              <Typography>
                Wishing you a Merry Christmas!
              </Typography>
            </Box>
          )}

        </form>

      </Box>

      <Typography className="contact-bottom">
        May your Christmas be filled with love, peace and joy! ❤️
      </Typography>

    </Box>
  )
}

export default Contact
