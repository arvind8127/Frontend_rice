import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = ({ user, onLogout }) => {
  const [dropdown, setDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      {/* Logo */}
      <h2 className="logo">Jay Shiv</h2>

      {/* Hamburger */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav Links */}
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
        </li>
        <li>
          <Link to="/service" onClick={() => setMenuOpen(false)}>
            Service
          </Link>
        </li>
        <li>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </li>
      </ul>

      {/* Right Side */}
      {user ? (
        <div className="profile-wrapper" ref={dropdownRef}>
          <div
            className="profile-circle"
            onClick={() => setDropdown(!dropdown)}
          >
            {user.name?.charAt(0).toUpperCase()}
          </div>

          {dropdown && (
            <div className="dropdown">
              <Link
                to="/profile"
                className="dropdown-item"
                onClick={() => setDropdown(false)}
              >
                My Account
              </Link>
              <button onClick={onLogout} className="dropdown-item logout">
                Logout
              </button>
            </div>
          )}
        </div>
      ) : (
        <Link to="/signup" className="signup-btn">
          Sign Up
        </Link>
      )}
    </nav>
  );
};

export default Navbar;
