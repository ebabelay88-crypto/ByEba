import React from "react";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-section">
      {/* Header */}
      <div className="contact-header">
        <h3>Contact</h3>
        <p>Feel free to get in touch using the form below.</p>
      </div>

      {/* Contact Info */}
      <div className="contact-info">
        <div className="info-card">
          <MdEmail className="info-icon" />
          <span>ebabelay88@gmail.com</span>
        </div>
        <div className="info-card">
          <MdPhone className="info-icon" />
          <span>+251 944 605 499</span>
        </div>
        <div className="info-card">
          <MdLocationOn className="info-icon" />
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </div>

      {/* Form */}
      <form className="contact-form">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" placeholder="Your Name" required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="Your Email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" placeholder="Your Message" rows="5" required></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
