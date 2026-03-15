import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">About Us</h1>

      <p className="about-text">
        Welcome to <span>MyApp</span>. Ye ek modern React application hai jo
        fast aur user-friendly experience provide karti hai.
      </p>

      <p className="about-text">
        Hum clean UI, strong performance aur simple design par focus karte hain.
      </p>

      <div className="about-card">
        <h3>Why Choose Us?</h3>
        <ul>
          <li>Fast & Responsive UI</li>
          <li>Clean Code Structure</li>
          <li>Modern React Practices</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
