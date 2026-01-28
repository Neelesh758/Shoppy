import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <form
        className="contact-form"
        action="https://formspree.io/f/mnnbwpev"
        method="post"
      >
        <div className="form-group">
          <label>First Name</label>
          <input type="text" name="firstName" required />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input type="text" name="lastName" required />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" required />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea name="message" required></textarea>
        </div>

        <button type="submit" className="submit-btn">Send</button>
      </form>
    </div>
  );
}

export default Contact;
