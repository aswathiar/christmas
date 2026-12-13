
import { useState, useEffect } from 'react'
import { Box, Typography } from '@mui/material'
import { FaGift, FaStar, FaSnowflake } from 'react-icons/fa'

function Experience() {
  const [openGift, setOpenGift] = useState(false)
  const [wish, setWish] = useState('')
  const [submittedWish, setSubmittedWish] = useState('')
  const [answer, setAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)

  const [daysLeft, setDaysLeft] = useState(0)

  const wishes = [
    "May your Christmas be filled with love and happiness! ❤️",
    "May your dreams sparkle like Christmas lights! ⭐",
    "Wishing you peace, joy and beautiful memories! 🎄",
    "May this season bring endless smiles and blessings! 🎁"
  ]

  const [giftMessage, setGiftMessage] = useState('')

  useEffect(() => {
    const today = new Date()
    const christmas = new Date('December 25, 2026')
    const difference = christmas - today
    setDaysLeft(Math.max(0, Math.ceil(difference / (1000 * 60 * 60 * 24))))
  }, [])

  const openSurprise = () => {
    const randomWish = wishes[Math.floor(Math.random() * wishes.length)]
    setGiftMessage(randomWish)
    setOpenGift(true)
  }

  const checkAnswer = (selected) => {
    if (answered) return

    setAnswer(selected)
    setAnswered(true)

    if (selected === 'Jesus Christ') {
      setScore(score + 1)
    }
  }

  const resetQuiz = () => {
    setAnswer('')
    setAnswered(false)
    setScore(0)
  }

  const submitWish = (e) => {
    e.preventDefault()

    if (wish.trim() !== '') {
      setSubmittedWish(wish)
      setWish('')
    }
  }

  return (
    <Box className="experience-page">

      <video className="experience-video" autoPlay muted loop playsInline>
        <source src="/experience-video.mp4" type="video/mp4" />
      </video>

      <div className="experience-overlay"></div>

      <div className="experience-snow">
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 27) % 100}%`,
              animationDelay: `${(i % 8) * 0.5}s`,
              animationDuration: `${5 + (i % 5)}s`
            }}
          >
            ❄
          </span>
        ))}
      </div>

    
      <Box className="experience-heading">
        <Typography className="experience-small-title">
          ✨ FEEL THE MAGIC OF CHRISTMAS ✨
        </Typography>

        <Typography className="experience-main-title">
          Christmas Experience
        </Typography>

        <Typography className="experience-subtitle">
          Explore the Magic of Christmas and Discover Your Surprise!
        </Typography>
      </Box>

   
      <Box className="christmas-countdown">
        <FaStar />
        <Typography>
          Only <b>{daysLeft} Days</b> Until Christmas!
        </Typography>
        <FaStar />
      </Box>

     
      <Box className="experience-section">

        <Typography className="experience-section-title">
          🎁 A Special Christmas Surprise
        </Typography>

        <Typography className="experience-section-text">
          There is a little surprise waiting for you!
        </Typography>

        <Box className="surprise-gift">

          <div className="big-gift">🎁</div>

          {!openGift ? (
            <button className="experience-button" onClick={openSurprise}>
              <FaGift /> Open Your Gift
            </button>
          ) : (
            <Box className="surprise-message">
              <Typography className="gift-title">
                ✨ Your Christmas Surprise!
              </Typography>

              <Typography className="gift-text">
                {giftMessage}
              </Typography>

              <button
                className="experience-button"
                onClick={openSurprise}
              >
                Open Another Surprise
              </button>
            </Box>
          )}

        </Box>
      </Box>

   
      <Box className="experience-section quiz-section">

        <Typography className="experience-section-title">
          ⭐ Christmas Quiz
        </Typography>

        <Typography className="experience-section-text">
          Let's test your Christmas knowledge!
        </Typography>

        <Box className="quiz-card">

          <Typography className="quiz-question">
            Who is celebrated on Christmas Day?
          </Typography>

          <div className="quiz-options">
            {['Santa Claus', 'Jesus Christ', 'Saint Nicholas'].map((option) => (
              <button
                key={option}
                className={`quiz-option ${
                  answered && option === 'Jesus Christ' ? 'correct-answer' : ''
                } ${
                  answered && answer === option && option !== 'Jesus Christ'
                    ? 'wrong-answer'
                    : ''
                }`}
                onClick={() => checkAnswer(option)}
                disabled={answered}
              >
                {option}
              </button>
            ))}
          </div>

          {answered && (
            <Typography className="quiz-result">
              {answer === 'Jesus Christ'
                ? '🎉 Correct Answer! Well Done!'
                : '✨ The correct answer is Jesus Christ.'}
            </Typography>
          )}

          <Typography className="quiz-score">
            Your Score: {score}
          </Typography>

          {answered && (
            <button className="experience-button" onClick={resetQuiz}>
              Play Again
            </button>
          )}

        </Box>
      </Box>

    
      <Box className="experience-section wish-section">

        <Typography className="experience-section-title">
          🌟 Make a Christmas Wish
        </Typography>

        <Typography className="experience-section-text">
          Write your beautiful Christmas wish!
        </Typography>

        <form className="wish-form" onSubmit={submitWish}>
          <input
            type="text"
            placeholder="Type your Christmas wish..."
            value={wish}
            onChange={(e) => setWish(e.target.value)}
          />

          <button type="submit" className="experience-button">
            Send Wish ✨
          </button>
        </form>

        {submittedWish && (
          <Box className="wish-result">
            <FaStar />
            <Typography>{submittedWish}</Typography>
            <Typography>🎄 Merry Christmas! 🎄</Typography>
          </Box>
        )}

      </Box>

      
      <Box className="experience-bottom">
        <FaSnowflake />
        <Typography>
          Christmas is the season of giving, sharing and spreading happiness.
        </Typography>
        <Typography className="experience-merry">
          Merry Christmas! ❤️
        </Typography>
      </Box>

    </Box>
  )
}

export default Experience
