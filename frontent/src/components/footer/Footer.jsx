import React from "react";
import "./footer.css";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-box-1">
          <div className="footer-logo">
            <Link to="/">
              <img src={logo} alt="logo" />
              <h1>SkillX</h1>
            </Link>
          </div>
          <p>
            SkillX provides high-quality MERN stack courses designed for
            practical learning. From fundamentals to advanced concepts, we focus
            on real project experience, clean code practices, and career-ready
            development skills.
          </p>
        </div>
        <div className="footer-box">
          <h1>Quick Links</h1>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/roadmap">Roadmap</Link>
          <Link to="/study">Study meterials</Link>
        </div>
        <div className="footer-box">
          <h1>Account</h1>
          <Link to="">login</Link>
          <Link to="">admin</Link>

         
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 SkillX. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
