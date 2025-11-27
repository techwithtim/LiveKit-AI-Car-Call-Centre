import { useState } from 'react'
import './App.css'

function App() {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="logo">My Native Tree</div>
          <nav className="nav">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="#about">About</a>
            <a href="#help">Help</a>
          </nav>
          <button className="cta-button">Get Started</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Capture your history in digital private Data-base</h1>
            <p>Preserve your family legacy for generations to come with our secure, AI-powered platform</p>
            <button className="hero-cta">Start Your Journey</button>
          </div>
          <div className="hero-image">
            <div className="family-photo-placeholder">
              <div className="photo-grid">
                <div className="photo-item"></div>
                <div className="photo-item"></div>
                <div className="photo-item"></div>
                <div className="photo-item"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section className="ai-chat-section">
        <div className="section-content">
          <h2>Chat with your private AI family historian</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">💬</div>
              <h3>Preserve your family's unique history and legacy</h3>
              <p>Document stories, memories, and important moments that define your family</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🤖</div>
              <h3>AI-powered conversations to capture memories</h3>
              <p>Our intelligent assistant helps you organize and preserve your family history</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <h3>Secure, private storage for your family stories</h3>
              <p>Your memories are protected with enterprise-grade encryption</p>
            </div>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="legacy-section">
        <div className="section-content">
          <h2>Your Legacy, Digitally Preserved</h2>
          <p>Keep your family history safe, organized, and accessible for future generations</p>
          <div className="legacy-visual">
            <div className="legacy-placeholder"></div>
          </div>
        </div>
      </section>

      {/* Why Families Choose Section */}
      <section className="why-choose-section">
        <div className="section-content">
          <h2>Why Families Choose My Native Tree</h2>
          <p className="section-subtitle">Keep it all in one place.</p>
          <div className="why-grid">
            <div className="why-item">
              <div className="why-image-placeholder"></div>
              <h3>Organize Your Photos</h3>
              <p>Keep all your family photos in one secure location with smart organization</p>
            </div>
            <div className="why-item">
              <div className="why-image-placeholder"></div>
              <h3>Preserve Stories</h3>
              <p>Capture and preserve family stories and memories for future generations</p>
            </div>
            <div className="why-item">
              <div className="why-image-placeholder"></div>
              <h3>Build Your Tree</h3>
              <p>Create a comprehensive family tree with rich historical context</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="why-now-section">
        <div className="section-content">
          <h2>Why now?</h2>
          <div className="why-now-grid">
            <div className="why-now-item">
              <div className="why-now-image-placeholder"></div>
              <h3>Because families lose stories everyday</h3>
              <p>Don't let precious memories fade away. Start preserving them today.</p>
            </div>
            <div className="why-now-item">
              <div className="why-now-image-placeholder"></div>
              <h3>Future generations deserve to know their roots</h3>
              <p>Give your descendants the gift of knowing where they came from</p>
            </div>
          </div>
        </div>
      </section>

      {/* Secure Content Section */}
      <section className="secure-section">
        <div className="section-content">
          <h2>Secure Your Content For Just You and Your Family.</h2>
          <p>No ads, no tracking, no data selling. Your family history belongs to you alone.</p>
          <div className="secure-visual">
            <div className="secure-image-placeholder"></div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" id="pricing">
        <div className="section-content">
          <h2>Simple, Transparent Pricing</h2>
          <div className="pricing-toggle">
            <button className="toggle-btn active">Monthly</button>
            <button className="toggle-btn">Annually</button>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Free</h3>
              <p className="price">$0</p>
              <p className="price-period">Forever</p>
              <ul className="features-list">
                <li>✓ Up to 100 photos</li>
                <li>✓ Basic family tree</li>
                <li>✓ 5 AI conversations per month</li>
                <li>✓ Secure storage</li>
                <li>✓ Mobile access</li>
              </ul>
              <button className="pricing-btn">Get Started</button>
            </div>
            <div className="pricing-card featured">
              <div className="popular-badge">Most Popular</div>
              <h3>Premium</h3>
              <p className="price">$9.99</p>
              <p className="price-period">per month</p>
              <ul className="features-list">
                <li>✓ Unlimited photos and videos</li>
                <li>✓ Advanced family tree builder</li>
                <li>✓ Unlimited AI conversations</li>
                <li>✓ Priority support</li>
                <li>✓ Export capabilities</li>
                <li>✓ Collaboration features</li>
                <li>✓ Advanced privacy controls</li>
              </ul>
              <button className="pricing-btn primary">Start Free Trial</button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section" id="faq">
        <div className="section-content">
          <h2>Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about My Native Tree</p>
          <div className="faq-list">
            <div className={`faq-item ${activeFAQ === 0 ? 'active' : ''}`} onClick={() => toggleFAQ(0)}>
              <div className="faq-question">
                <h3>How secure is my family data?</h3>
                <span className="faq-icon">{activeFAQ === 0 ? '−' : '+'}</span>
              </div>
              {activeFAQ === 0 && (
                <div className="faq-answer">
                  <p>Your data is encrypted end-to-end and stored on secure servers. We never share or sell your information.</p>
                </div>
              )}
            </div>
            <div className={`faq-item ${activeFAQ === 1 ? 'active' : ''}`} onClick={() => toggleFAQ(1)}>
              <div className="faq-question">
                <h3>Can I share my family tree with relatives?</h3>
                <span className="faq-icon">{activeFAQ === 1 ? '−' : '+'}</span>
              </div>
              {activeFAQ === 1 && (
                <div className="faq-answer">
                  <p>Yes! Premium users can invite family members to view and collaborate on the family tree.</p>
                </div>
              )}
            </div>
            <div className={`faq-item ${activeFAQ === 2 ? 'active' : ''}`} onClick={() => toggleFAQ(2)}>
              <div className="faq-question">
                <h3>What formats can I export my data in?</h3>
                <span className="faq-icon">{activeFAQ === 2 ? '−' : '+'}</span>
              </div>
              {activeFAQ === 2 && (
                <div className="faq-answer">
                  <p>Premium users can export in PDF, GEDCOM, and JSON formats for maximum compatibility.</p>
                </div>
              )}
            </div>
            <div className={`faq-item ${activeFAQ === 3 ? 'active' : ''}`} onClick={() => toggleFAQ(3)}>
              <div className="faq-question">
                <h3>How does the AI family historian work?</h3>
                <span className="faq-icon">{activeFAQ === 3 ? '−' : '+'}</span>
              </div>
              {activeFAQ === 3 && (
                <div className="faq-answer">
                  <p>Our AI assistant helps you organize memories, suggests relevant questions, and helps create a comprehensive family narrative.</p>
                </div>
              )}
            </div>
            <div className={`faq-item ${activeFAQ === 4 ? 'active' : ''}`} onClick={() => toggleFAQ(4)}>
              <div className="faq-question">
                <h3>Can I cancel my subscription anytime?</h3>
                <span className="faq-icon">{activeFAQ === 4 ? '−' : '+'}</span>
              </div>
              {activeFAQ === 4 && (
                <div className="faq-answer">
                  <p>Yes, you can cancel anytime. Your data remains accessible even after cancellation.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-content">
          <h2>What Are Our Users Saying</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-avatar"></div>
              <p className="testimonial-text">"My Native Tree helped me preserve my grandmother's stories before it was too late. Priceless!"</p>
              <p className="testimonial-author">- Sarah M.</p>
            </div>
            <div className="testimonial-card featured">
              <div className="testimonial-avatar"></div>
              <p className="testimonial-text">"The AI assistant is incredible. It helped me organize 50 years of family photos in just a few days."</p>
              <p className="testimonial-author">- Michael R.</p>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-avatar"></div>
              <p className="testimonial-text">"Finally, a place where my entire family can contribute to our shared history. Love it!"</p>
              <p className="testimonial-author">- Jennifer L.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Building Digital Library Section */}
      <section className="digital-library-section">
        <div className="section-content">
          <h2>Building a digital library</h2>
          <p>Start preserving your family's legacy today. It's free to get started.</p>
          <button className="cta-button large">Get Started</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h4>My Native Tree</h4>
            <p>Preserving family histories for future generations</p>
          </div>
          <div className="footer-column">
            <h4>Product</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#security">Security</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Resources</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#privacy">Privacy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 My Native Tree. All rights reserved.</p>
          <div className="social-links">
            <a href="#twitter">Twitter</a>
            <a href="#facebook">Facebook</a>
            <a href="#instagram">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
