
import { Link } from "react-router-dom";
import {
  FaTree,
  FaHeart,
  FaInstagram,
  FaFacebook,
  FaEnvelope,
  FaSnowflake
} from "react-icons/fa";


function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <h2><FaTree /> Christmas Wonderland</h2>
          <p>
            Experience the magic of Christmas with beautiful stories,
            festive surprises and joyful moments.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/story">Christmas Story</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Spread the Joy</h3>
          <p><FaEnvelope /> Merry Christmas!</p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          Made with <FaHeart className="heart-icon" /> and Christmas magic
        </p>
        <p>
          <FaSnowflake /> © 2026 Christmas Wonderland
        </p>
      </div>

    </footer>
  );
}

export default Footer;
