import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <h2 className="company-name">MyCompany</h2>

      <div className="social-links">
        <a href="https://instagram.com" target="_blank">Instagram</a>
        <a href="https://wa.me/919455082062" target="_blank">WhatsApp</a>
        <a href="https://facebook.com" target="_blank">Facebook</a>
      </div>

      <p className="contact">
        Contact No: <span>9455082062</span>
      </p>

      <p className="copyright">
        © 2026 MyCompany. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
