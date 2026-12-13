
import { Box, Typography } from "@mui/material";
import { FaGift, FaStar, FaGlobe, FaHeart } from "react-icons/fa";

function About() {
  return (
    <Box className="about-page">

     
      <video className="about-video" autoPlay muted loop playsInline>
        <source src="/about-video.mp4" type="video/mp4" />
      </video>

      <Box className="about-overlay"></Box>

      
      <Box className="about-snow">
        ❄　❅　❄　❆　❄　❅　❄　❆
      </Box>

     
      <Box className="about-hero">
        <Typography className="about-small-title">
          ✨ THE MAGIC OF CHRISTMAS ✨
        </Typography>

        <Typography className="about-main-title">
          About Christmas
        </Typography>

        <Typography className="about-subtitle">
          A season of love, joy, hope and togetherness.
        </Typography>

        <Typography className="about-description">
          Christmas is a beautiful celebration that brings people together
          through love, kindness, happiness and the spirit of giving.
          It is a time to share smiles, create memories and spread joy
          throughout the world.
        </Typography>
      </Box>

      
      <Box className="about-content">

        <Box className="about-card">
          <FaStar className="about-icon" />

          <Typography className="about-card-title">
            Meaning of Christmas
          </Typography>

          <Typography className="about-card-text">
            Christmas celebrates the birth of Jesus Christ.
            It reminds us of love, peace, hope, kindness and forgiveness.
          </Typography>
        </Box>

        <Box className="about-card">
          <FaGift className="about-icon" />

          <Typography className="about-card-title">
            Christmas Traditions
          </Typography>

          <Typography className="about-card-text">
            Decorating Christmas trees, exchanging gifts,
            singing carols, lighting stars and spending time
            with family are popular Christmas traditions.
          </Typography>
        </Box>

        <Box className="about-card">
          <FaGlobe className="about-icon" />

          <Typography className="about-card-title">
            Around the World
          </Typography>

          <Typography className="about-card-text">
            People around the world celebrate Christmas
            in different ways with beautiful decorations,
            festive meals, music and joyful gatherings.
          </Typography>
        </Box>

      </Box>

      {/* Closing Message */}
      <Box className="about-message">
        <FaHeart className="about-heart" />

        <Typography className="about-message-title">
          Christmas is not just a day...
        </Typography>

        <Typography className="about-message-text">
          It's a feeling of love, sharing and happiness
          that lives in our hearts.
        </Typography>

        <Typography className="about-merry">
          Merry Christmas! 🎄
        </Typography>
      </Box>

    </Box>
  );
}

export default About;
