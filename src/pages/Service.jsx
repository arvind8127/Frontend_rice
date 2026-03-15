import React from "react";

import "../styles/Service.css";

const Service = () => {
  return (
    <div className="service-container">
      <h1 className="service-title">Our Services</h1>

      <p className="service-subtitle">
        Hum aapko modern, fast aur scalable digital services provide karte hain.
      </p>

      <div className="service-grid">
        <div className="service-card">
          <h3>Web Development</h3>
          <p>
            Responsive aur fast websites using React, HTML, CSS & JavaScript.
          </p>
        </div>

        <div className="service-card">
          <h3>UI / UX Design</h3>
          <p>
            Clean aur user-friendly designs jo users ko attract karein.
          </p>
        </div>

        <div className="service-card">
          <h3>Backend Development</h3>
          <p>
            Secure APIs aur databases using Node.js & MongoDB.
          </p>
        </div>

        <div className="service-card">
          <h3>SEO Optimization</h3>
          <p>
            Website ranking improve karne ke liye SEO best practices.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Service;
