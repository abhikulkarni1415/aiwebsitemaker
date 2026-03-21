import { useNavigate } from "react-router-dom";

function AboutUsPage() {
  const navigate = useNavigate();

  return (
    <div className="page-wrapper">
      <header className="navbar">
        <div className="navbar-content">
          <div className="logo" onClick={() => navigate("/")}>
            <span className="logo-icon">⚡</span>
            <span className="logo-text">AI Website Maker</span>
          </div>
          <div className="nav-links">
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("/about"); }} className="nav-link active">About</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("/privacy"); }} className="nav-link">Privacy</a>
            <button className="nav-button" onClick={() => navigate("/login")}>Get Started</button>
          </div>
        </div>
      </header>

      <section className="page-hero">
        <h1>About AI Website Maker</h1>
        <p>Empowering businesses to create stunning websites with artificial intelligence</p>
      </section>

      <main className="page-content">
        <div className="content-max">
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              AI Website Maker is on a mission to democratize web design. We believe that every business, regardless of size or technical expertise, deserves access to professional, conversion-focused websites. Our AI-powered platform eliminates barriers to entry by generating complete, production-ready React components tailored to your industry in just minutes.
            </p>
          </section>

          <section className="about-section">
            <h2>What We Do</h2>
            <p>
              We combine cutting-edge artificial intelligence with modern web technologies to create a seamless experience for users. Simply provide your business details and industry category, and our AI generates a complete, responsive website component ready for deployment.
            </p>
            <div className="features-list">
              <div className="feature-item">
                <h3>🤖 AI-Powered Generation</h3>
                <p>Advanced AI understands your industry and creates tailored designs</p>
              </div>
              <div className="feature-item">
                <h3>⚡ Instant Deployment</h3>
                <p>Production-ready React components that work out of the box</p>
              </div>
              <div className="feature-item">
                <h3>🎨 Industry-Specific Design</h3>
                <p>Designs optimized for conversion based on business category</p>
              </div>
              <div className="feature-item">
                <h3>🔧 Full Customization</h3>
                <p>Built with Tailwind CSS for easy modifications</p>
              </div>
              <div className="feature-item">
                <h3>📱 Fully Responsive</h3>
                <p>Works seamlessly on all devices and screen sizes</p>
              </div>
              <div className="feature-item">
                <h3>🔐 Firebase Integration</h3>
                <p>Backend and database ready with Firestore</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Our Story</h2>
            <p>
              AI Website Maker was born from a simple observation: talented businesses were spending thousands of dollars and weeks of time on website development, often without achieving the results they needed. Meanwhile, developers were overwhelmed with repetitive design and coding tasks.
            </p>
            <p>
              We decided to change this. By leveraging modern AI and React technologies, we built a platform that accelerates the entire website creation process. Today, thousands of businesses use AI Website Maker to launch professional websites faster and more affordably than ever before.
            </p>
          </section>

          <section className="about-section">
            <h2>Technology Stack</h2>
            <p>
              We use the latest technologies to ensure reliability, security, and performance:
            </p>
            <div className="tech-stack">
              <div className="tech-item">React 19</div>
              <div className="tech-item">Tailwind CSS</div>
              <div className="tech-item">Firebase Auth</div>
              <div className="tech-item">Firestore Database</div>
              <div className="tech-item">OpenAI API</div>
              <div className="tech-item">Vite</div>
            </div>
          </section>

          <section className="about-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Simplicity</h3>
                <p>We make complex technology accessible to everyone</p>
              </div>
              <div className="value-card">
                <h3>Quality</h3>
                <p>Every generated website meets professional standards</p>
              </div>
              <div className="value-card">
                <h3>Innovation</h3>
                <p>We continuously improve using latest AI advancements</p>
              </div>
              <div className="value-card">
                <h3>Trust</h3>
                <p>Your data is secure and never shared with third parties</p>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Join Us</h2>
            <p>
              Whether you're a small business owner, freelancer, or developer, AI Website Maker empowers you to create professional websites efficiently. Join thousands of satisfied users today and transform your web presence.
            </p>
            <button className="cta-primary-large" onClick={() => window.location.href = "/"}>
              Get Started Now
            </button>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>AI Website Maker</h4>
            <p>Generate professional websites powered by AI.</p>
          </div>
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="/#features">Features</a></li>
              <li><a href="/#testimonials">Testimonials</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
              <li><a href="/privacy">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 AI Website Maker. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default AboutUsPage;
