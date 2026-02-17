import { Link } from 'react-router-dom'
import { Linkedin, Mail } from 'lucide-react'
import './Footer.css'

const CALENDLY_URL = 'https://calendly.com'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* CTA Banner */}
        <div className="footer__cta">
          <div className="footer__cta-content">
            <span className="section-label">Ready to start?</span>
            <h2>Let's unlock your<br />government contracts.</h2>
          </div>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-arrow">
            Book a Consult
          </a>
        </div>

        <div className="footer__divider" />

        <div className="footer__grid">
          <div className="footer__col footer__col--brand">
            <div className="footer__brand">
              <span className="footer__brand-icon">§</span>
              <span className="footer__brand-name">Quality Certifications</span>
            </div>
            <p className="footer__tagline">
              A Division of ByteLaw Partners — Attorneys at Law
            </p>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Navigate</h4>
            <ul className="footer__nav">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Services</h4>
            <ul className="footer__nav">
              <li><Link to="/services">MBE Certification</Link></li>
              <li><Link to="/services">WBE Certification</Link></li>
              <li><Link to="/services">SBA 8(a) Program</Link></li>
              <li><Link to="/services">GSA Schedule</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Connect</h4>
            <ul className="footer__nav">
              <li>
                <a href="mailto:admin@bytelawpartners.com">
                  <Mail size={14} /> admin@bytelawpartners.com
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/arnav-chauhan/" target="_blank" rel="noopener noreferrer">
                  <Linkedin size={14} /> LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} Quality Certifications. All rights reserved. A specialized service division of ByteLaw Partners.
          </p>
          <p className="footer__disclaimer">
            We are a consulting firm assisting with government certifications. We do not guarantee government approval, though our success rate is high.
          </p>
        </div>
      </div>
    </footer>
  )
}
