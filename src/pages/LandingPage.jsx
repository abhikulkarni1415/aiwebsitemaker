import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ContactUsModal from "../components/ContactUsModal";

function LandingPage() {
  const navigate = useNavigate();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const testimonials = [
    {
      text: "Generated a stunning website in minutes. No coding required!",
      author: "Sarah Mitchell",
      role: "Small Business Owner",
      initials: "SM",
    },
    {
      text: "The AI understands our industry perfectly. Results exceeded expectations.",
      author: "James Rodriguez",
      role: "Tech Startup Founder",
      initials: "JR",
    },
    {
      text: "Professional quality, fraction of the cost and time. Highly recommend.",
      author: "Emma Chen",
      role: "Freelance Consultant",
      initials: "EC",
    },
  ];

  const features = [
    { title: "AI-Powered", description: "Smart generation tailored to your industry" },
    { title: "Instant Deploy", description: "Production-ready React components" },
    { title: "Fully Customizable", description: "Built with Tailwind CSS" },
    { title: "Firebase Ready", description: "Backend and database included" },
  ];

  return (
    <div className="landing-page">
      <header className="navbar">
        <div className="navbar-content">
          <div className="logo" onClick={() => navigate("/")}>
            <span className="logo-icon">⚡</span>
            <span className="logo-text">AI Website Maker</span>
          </div>
          <div className="nav-links">
            <a href="/about" className="nav-link">About</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsContactModalOpen(true); }} className="nav-link">Contact</a>
            <button
              className="nav-button"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Welcome to AI Website Maker</p>
          <h1 className="hero-title">
            Generate Professional Websites <span className="highlight">in Minutes</span>
          </h1>
          <p className="hero-subtitle">
            Enter your business details and let AI create a stunning, conversion-focused React website component tailored to your industry.
          </p>
          <div className="hero-buttons">
            <button
              className="cta-primary"
              onClick={() => navigate("/login")}
            >
              Get Started Now
            </button>
            <button className="cta-secondary" onClick={() => {
              document.querySelector(".features").scrollIntoView({ behavior: "smooth" });
            }}>
              Learn More
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card gradient-1">
            <div className="card-bar"></div>
          </div>
          <div className="hero-card gradient-2">
            <div className="card-bar"></div>
          </div>
          <div className="hero-card gradient-3">
            <div className="card-bar"></div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="features-header">
          <h2>Powerful Features</h2>
          <p>Everything you need to generate professional websites</p>
        </div>
        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{idx + 1}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <div className="testimonials-header">
          <h2>Loved by Users</h2>
          <p>See what our customers have to say</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.initials}</div>
                <div className="author-info">
                  <p className="author-name">{testimonial.author}</p>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Build Your Website?</h2>
        <p>Join thousands of businesses using AI Website Maker</p>
        <button className="cta-primary-large" onClick={() => navigate("/login")}>
          Get Started for Free
        </button>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>AI Website Maker</h4>
            <p>Generate professional websites powered by AI.</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setIsContactModalOpen(true); }}>Contact</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 AI Website Maker. All rights reserved.</p>
        </div>
      </footer>

      <ContactUsModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}

export default LandingPage;
