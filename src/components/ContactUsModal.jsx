import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

const COUNTRY_CODES = [
  { code: "+1", country: "US/Canada" },
  { code: "+44", country: "UK" },
  { code: "+61", country: "Australia" },
  { code: "+91", country: "India" },
  { code: "+86", country: "China" },
  { code: "+81", country: "Japan" },
  { code: "+33", country: "France" },
  { code: "+49", country: "Germany" },
  { code: "+39", country: "Italy" },
  { code: "+34", country: "Spain" },
  { code: "+31", country: "Netherlands" },
  { code: "+46", country: "Sweden" },
  { code: "+7", country: "Russia" },
  { code: "+55", country: "Brazil" },
  { code: "+27", country: "South Africa" },
  { code: "+65", country: "Singapore" },
  { code: "+60", country: "Malaysia" },
  { code: "+66", country: "Thailand" },
];

function ContactUsModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+1",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [error, setError] = useState("");

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, "contactSubmissions"), {
        name: formData.name,
        email: formData.email,
        phone: `${formData.countryCode} ${formData.phone}`,
        message: formData.message,
        createdAt: serverTimestamp(),
      });

      setSubmitStatus("Thank you! We'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", countryCode: "+1", phone: "", message: "" });
      setTimeout(() => {
        setSubmitStatus("");
        onClose();
      }, 2500);
    } catch (submitError) {
      setError(submitError?.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="modal-header-gradient">
          <div className="modal-header-icon">💬</div>
          <h2 className="modal-title">Let's Talk</h2>
          <p className="modal-subtitle">We typically reply within a few hours</p>
        </div>

        {submitStatus ? (
          <div className="modal-success-screen">
            <div className="modal-success-icon">🎉</div>
            <h3>Message Sent!</h3>
            <p>{submitStatus}</p>
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="modal-field">
              <label htmlFor="contact-name">
                <span className="field-icon">👤</span> Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your full name"
                required
              />
            </div>

            <div className="modal-field">
              <label htmlFor="contact-email">
                <span className="field-icon">✉️</span> Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="modal-field modal-phone-row">
              <div className="phone-code-wrap">
                <label htmlFor="contact-code">
                  <span className="field-icon">🌍</span> Code
                </label>
                <select
                  id="contact-code"
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleInputChange}
                >
                  {COUNTRY_CODES.map((item) => (
                    <option key={`${item.code}-${item.country}`} value={item.code}>
                      {item.code} {item.country}
                    </option>
                  ))}
                </select>
              </div>
              <div className="phone-number-wrap">
                <label htmlFor="contact-phone">
                  <span className="field-icon">📱</span> Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="5551234567"
                  required
                />
              </div>
            </div>

            <div className="modal-field">
              <label htmlFor="contact-message">
                <span className="field-icon">💭</span> Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us what's on your mind..."
                rows={4}
                required
              />
            </div>

            {error && <p className="error-text modal-error">{error}</p>}

            <button
              type="submit"
              className="modal-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="btn-generating">
                  <span className="btn-spinner" /> Sending...
                </span>
              ) : (
                "🚀 Send Message"
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ContactUsModal;

