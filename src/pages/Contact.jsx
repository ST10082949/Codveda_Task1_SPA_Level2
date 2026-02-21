import { useState } from "react";
import { FaEnvelope, FaUser, FaPaperPlane } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page">
      <div className="contact-card">

        <h1>Contact Us</h1>
        <p className="contact-subtitle">
          Have feedback or suggestions? Send a message below.
        </p>

        {submitted ? (
          <div className="success-box">
            <FaPaperPlane />
            <p>Your message has been successfully submitted.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            
            <div className="input-group">
              <FaUser />
             <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
                aria-label="Full Name"
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <FaEnvelope />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                onChange={handleChange}
              />
            </div>

            <textarea
              name="message"
              placeholder="Your Message"
              required
              aria-label="Message"
              onChange={handleChange}
            />

            <button type="submit">Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default Contact;