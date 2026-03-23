import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ContactUsModal from "../components/ContactUsModal";

const CURRENT_YEAR = new Date().getFullYear();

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
    { icon: "🤖", title: "AI-Powered", description: "Smart generation tailored precisely to your industry" },
    { icon: "⚡", title: "Instant Deploy", description: "Production-ready code in under 60 seconds" },
    { icon: "🎨", title: "Fully Customizable", description: "Chat to refine every detail in plain English" },
    { icon: "🔥", title: "Firebase Ready", description: "Backend, auth & database already connected" },
  ];

  const stats = [
    { value: "1,200+", label: "Websites Generated" },
    { value: "50+", label: "Industries Supported" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "< 30s", label: "Average Build Time" },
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
          <p className="hero-eyebrow">🤖 Powered by GPT-4 AI</p>
          <h1 className="hero-title">
            Launch a Stunning Website <span className="highlight">in Under 60 Seconds</span>
          </h1>
          <p className="hero-subtitle">
            Enter your business details. AI designs, codes, and delivers a fully responsive, industry-perfect website — no designers, no developers, no waiting.
          </p>
          <div className="hero-buttons">
            <button
              className="cta-primary"
              onClick={() => navigate("/login")}
            >
              ⚡ Get Started Free
            </button>
            <button className="cta-secondary" onClick={() => {
              document.querySelector(".features")?.scrollIntoView({ behavior: "smooth" });
            }}>
              See How It Works ↓
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-browser-mockup">
            <div className="browser-topbar">
              <span className="browser-dot dot-red" />
              <span className="browser-dot dot-yellow" />
              <span className="browser-dot dot-green" />
              <div className="browser-address-bar">
                <span className="browser-lock">🔒</span>
                <span>myawesomebusiness.com</span>
              </div>
            </div>
            <div className="browser-body">
              <div className="mock-nav-bar">
                <div className="mock-logo-bar" />
                <div className="mock-nav-links">
                  <span /><span /><span />
                </div>
              </div>
              <div className="mock-hero-section">
                <div className="mock-hero-text">
                  <div className="mock-h1 shimmer-bar" />
                  <div className="mock-h1 shimmer-bar" style={{ width: "70%" }} />
                  <div className="mock-para shimmer-bar" />
                  <div className="mock-para shimmer-bar" style={{ width: "80%" }} />
                  <div className="mock-cta-row">
                    <div className="mock-btn-primary shimmer-bar" />
                    <div className="mock-btn-ghost shimmer-bar" />
                  </div>
                </div>
                <div className="mock-hero-img shimmer-bar" />
              </div>
              <div className="mock-cards-row">
                <div className="mock-small-card shimmer-bar" />
                <div className="mock-small-card shimmer-bar" />
                <div className="mock-small-card shimmer-bar" />
              </div>
            </div>
            <div className="browser-glow" />
          </div>
          <div className="hero-badge-floating">
            <span>⚡</span> AI-generated in 18s
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="features-header">
          <p className="section-eyebrow">Why Choose Us</p>
          <h2>Everything You Need to Launch</h2>
          <p>From blank page to production-ready website — powered by AI</p>
        </div>
        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon feature-icon-emoji">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="stats-band">
        <div className="stats-inner">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-item">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <div className="testimonials-header">
          <p className="section-eyebrow">Customer Stories</p>
          <h2>Loved by Thousands</h2>
          <p>Real results from real businesses around the world</p>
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
        <div className="cta-glow" />
        <p className="section-eyebrow">Get Started Today</p>
        <h2>Ready to Build Your Dream Website?</h2>
        <p>Join thousands of businesses that launched with AI Website Maker</p>
        <button className="cta-primary-large" onClick={() => navigate("/login")}>
          ⚡ Start Building for Free
        </button>
        <p className="cta-no-cc">No credit card required &nbsp;·&nbsp; Ready in seconds</p>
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
          <p>&copy; {CURRENT_YEAR} AI Website Maker. All rights reserved.</p>
        </div>
      </footer>

      <ContactUsModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}

export default LandingPage;
