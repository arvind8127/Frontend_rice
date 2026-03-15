
import React, { useState } from "react";
import "../styles/Contact.css";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappNumber = "919455082062";

    const text = `Hello 👋
Name: ${name}
Email: ${email}
Message: ${message}`;

    const encodedText = encodeURIComponent(text);

    // 🔥 WhatsApp auto open with message
    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    // ✅ Form clear
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>

      <p className="contact-subtitle">
        Koi bhi sawal ho ya project discuss karna ho, hume message bhejo 🙂
      </p>

      <div className="contact-box">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button type="submit">Send on WhatsApp</button>
        </form>

        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>Email: support@myapp.com</p>
          <p>Phone: +91 94550 82062</p>
          <p>Location: India</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
