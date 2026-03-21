import { useNavigate } from "react-router-dom";

function PrivacyPolicyPage() {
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
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("/about"); }} className="nav-link">About</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("/privacy"); }} className="nav-link active">Privacy</a>
            <button className="nav-button" onClick={() => navigate("/login")}>Get Started</button>
          </div>
        </div>
      </header>

      <section className="page-hero">
        <h1>Privacy Policy</h1>
        <p>Your privacy is important to us</p>
      </section>

      <main className="page-content">
        <div className="content-max policy-content">
          <p className="last-updated">Last Updated: March 17, 2026</p>

          <section className="policy-section">
            <h2>1. Introduction</h2>
            <p>
              AI Website Maker ("we", "us", "our", or "Company") operates the App (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
            </p>
          </section>

          <section className="policy-section">
            <h2>2. Information Collection and Use</h2>
            <p>We collect several different types of information for various purposes to provide and improve our Service to you.</p>

            <h3>Types of Data Collected:</h3>
            <ul>
              <li><strong>Account Data:</strong> Email address, password hash, and authentication credentials</li>
              <li><strong>Business Data:</strong> Business name, industry, address, contact email, phone number</li>
              <li><strong>Generated Website Data:</strong> Component names, code, styles, and metadata</li>
              <li><strong>User Activity:</strong> Log data, IP address, browser type, and usage patterns</li>
              <li><strong>Contact Data:</strong> Name, email, phone number, and message content from support inquiries</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>3. Use of Data</h2>
            <p>AI Website Maker uses the collected data for various purposes:</p>
            <ul>
              <li>To provide and maintain our Service</li>
              <li>To notify you about changes to our Service</li>
              <li>To allow you to participate in interactive features of our Service</li>
              <li>To provide customer support and respond to your inquiries</li>
              <li>To gather analysis or valuable information so we can improve our Service</li>
              <li>To monitor the usage of our Service</li>
              <li>To detect, prevent, and address technical issues and fraud</li>
            </ul>
          </section>

          <section className="policy-section">
            <h2>4. Security of Data</h2>
            <p>
              The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.
            </p>
          </section>

          <section className="policy-section">
            <h2>5. Firebase and Third-Party Services</h2>
            <p>
              We use Firebase (by Google) for authentication and data storage. Firebase may collect usage information about your use of our Service. Please review Google's Privacy Policy for more information about how Firebase handles your data at: https://policies.google.com/privacy
            </p>
          </section>

          <section className="policy-section">
            <h2>6. User-Provided API Keys</h2>
            <p>
              When you provide a temporary API key for LLM services, we use it solely for the purpose of generating website components. We do not store your API key permanently. Your API key is only used during the active generation session and is never transmitted to any third party except the LLM service provider you authorize.
            </p>
          </section>

          <section className="policy-section">
            <h2>7. Cookies and Tracking</h2>
            <p>
              We use cookies and similar tracking technologies to track activity on our Service and we use this information to remember your preferences and understand how you use our Service. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </p>
          </section>

          <section className="policy-section">
            <h2>8. Links to Other Sites</h2>
            <p>
              Our Service may contain links to other sites that are not operated by us. If you click a third-party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit.
            </p>
          </section>

          <section className="policy-section">
            <h2>9. Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this Privacy Policy.
            </p>
          </section>

          <section className="policy-section">
            <h2>10. User Rights (GDPR and Privacy Laws)</h2>
            <p>Under applicable privacy laws, you may have the following rights:</p>
            <ul>
              <li>The right to access your personal data</li>
              <li>The right to rectify inaccurate data</li>
              <li>The right to request deletion of your data</li>
              <li>The right to restrict processing of your data</li>
              <li>The right to data portability</li>
              <li>The right to withdraw consent</li>
            </ul>
            <p>To exercise any of these rights, please contact us at support@aiwebsitemaker.com</p>
          </section>

          <section className="policy-section">
            <h2>11. Retention of Data</h2>
            <p>
              We retain your personal data only for as long as necessary to provide our Service and fulfill the purposes outlined in this Privacy Policy. User account data is retained until account deletion. Business data and generated website data are retained as associated with your account.
            </p>
          </section>

          <section className="policy-section">
            <h2>12. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <ul>
              <li>Email: privacy@aiwebsitemaker.com</li>
              <li>Phone: +1 (555) 000-0000</li>
            </ul>
            <p>
              Or visit our contact page: <a href="/contact">Contact Us</a>
            </p>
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

export default PrivacyPolicyPage;
