
import { useState, useEffect } from 'react'
import { FaPlay, FaPause, FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { Box, Typography } from '@mui/material'

function Story() {
  const [currentScene, setCurrentScene] = useState(0)
  const [playing, setPlaying] = useState(true)

  const scenes = [
    {
      title: "The Angel's Message",
      description: "An angel appeared to Mary and announced that she would give birth to a special child named Jesus.",
      image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=900"
    },
    {
      title: "Journey to Bethlehem",
      description: "Mary and Joseph travelled to Bethlehem, where they searched for a place to stay.",
      image: "https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21a?w=900"
    },
    {
      title: "Birth of Jesus",
      description: "Jesus was born in Bethlehem and laid in a manger. This became the heart of the Christmas story.",
      image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900"
    },
    {
      title: "Star of Bethlehem",
      description: "A bright star appeared in the sky and guided visitors towards the place where Jesus was born.",
      image: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=900"
    },
    {
      title: "The Shepherds",
      description: "Shepherds received the joyful news from angels and visited baby Jesus.",
      image: "https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21a?w=900"
    },
    {
      title: "Story of Santa Claus",
      description: "Saint Nicholas became known for his kindness and generosity. His tradition inspired the modern Santa Claus.",
      image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900"
    }
  ]

  const nextScene = () => {
    setCurrentScene((prev) => (prev + 1) % scenes.length)
  }

  const previousScene = () => {
    setCurrentScene((prev) => (prev - 1 + scenes.length) % scenes.length)
  }

  useEffect(() => {
    if (!playing) return

    const interval = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [playing, scenes.length])

  return (
    <Box className="story-page">

      <div className="story-snow">
        {Array.from({ length: 35 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 29) % 100}%`,
              animationDelay: `${(i % 7) * 0.6}s`,
              animationDuration: `${5 + (i % 5)}s`
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <Box className="story-heading">
        <Typography className="story-small-title">
          ✨ A MAGICAL CHRISTMAS JOURNEY ✨
        </Typography>

        <Typography className="story-main-title">
          The Story of Christmas
        </Typography>

        <Typography className="story-subtitle">
          A beautiful journey filled with love, hope and miracles
        </Typography>
      </Box>

      <Box className="storybook">

        <Box className="story-image-container" key={currentScene}>
          <img
            src={scenes[currentScene].image}
            alt={scenes[currentScene].title}
          />
          <div className="story-image-glow"></div>
        </Box>

        <Box className="story-content" key={`content-${currentScene}`}>
          <span className="scene-number">
            SCENE {currentScene + 1} / {scenes.length}
          </span>

          <Typography className="story-scene-title">
            {scenes[currentScene].title}
          </Typography>

          <Typography className="story-description">
            {scenes[currentScene].description}
          </Typography>

          <div className="story-progress">
            {scenes.map((scene, index) => (
              <button
                key={index}
                className={currentScene === index ? 'active-dot' : ''}
                onClick={() => setCurrentScene(index)}
                aria-label={`Go to ${scene.title}`}
              />
            ))}
          </div>
        </Box>

      </Box>

      <Box className="story-controls">

        <button onClick={previousScene}>
          <FaArrowLeft /> Previous
        </button>

        <button
          className="story-play"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <FaPause /> : <FaPlay />}
          {playing ? 'Pause' : 'Play'}
        </button>

        <button onClick={nextScene}>
          Next <FaArrowRight />
        </button>

      </Box>

      <Typography className="story-footer-text">
        ✨ Every Christmas story begins with a little miracle ✨
      </Typography>

    </Box>
  )
}

export default Story
