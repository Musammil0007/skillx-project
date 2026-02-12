import "./navBar.css";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { useState } from "react";
export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          <img src={logo} className="logo-img" alt="logo" />
          <h1>SkillX</h1>
        </Link>
      </div>
      <div className="nav-items">
        <div className="pages">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/roadmap">Roadmap</Link>
          <Link to="/study">Study meterials</Link>
        </div>
        <div className="nav-btns">
          <Link to="/login" className="sign-up">
            Login
          </Link>
        </div>
      </div>
      <i
        className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} menu-btn`}
        onClick={() => setMenuOpen(!menuOpen)}
      ></i>
      {menuOpen && (
        <div className="mob-nav">
          <Link
            to="/"
            className="mob-nav-icon"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="mob-nav-icon"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/roadmap"
            className="mob-nav-icon"
            onClick={() => setMenuOpen(false)}
          >
            Roadmap
          </Link>
          <Link
            to="/study"
            className="mob-nav-icon"
            onClick={() => setMenuOpen(false)}
          >
            Study Materials
          </Link>
          <Link
            to="/login"
            className="mob-nav-icon"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
