
import { NavLink } from "react-router-dom";
import { FaTree } from "react-icons/fa";

function Navbar() {
  return (
    <>
      <div className="christmas-lights">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index}></span>
        ))}
      </div>

      <div className="navbar-santa">🎅</div>

      <nav className="navbar">
        <div className="nav-container">

          <NavLink to="/" className="nav-logo">
            <FaTree className="logo-icon" />
            <span>Christmas <b>Wonderland</b></span>
          </NavLink>

          <div className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/story">Story</NavLink>
            <NavLink to="/experience">Experience</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>

        </div>
      </nav>
    </>
  );
}

export default Navbar;