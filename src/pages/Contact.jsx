import { useState } from 'react'
import {
  Mail,
  Linkedin,
  ArrowUpRight,
  Send,
  MapPin,
  Clock,
} from 'lucide-react'
import './Contact.css'

const CALENDLY_URL = 'https://calendly.com'

const certOptions = [
  'MBE - Minority Business Enterprise',
  'WBE - Women\'s Business Enterprise',
  'DBE - Disadvantaged Business Enterprise',
  'SBA 8(a) Program',
  'GSA Schedule',
  'RFP/Bid Monitoring',
  'Proposal Writing',
  'Not sure — need guidance',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    certification: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', form)
    setSubmitted(true)
  }

  return (
    <div className="page-transition">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Get In Touch</span>
          <h1>
            Contact us.
          </h1>
          <p className="page-hero__subtitle">
            Have questions about your eligibility? Ready to start your certification journey?
          </p>
        </div>
      </section>

      <section className="section contact">
        <div className="container">
          <div className="contact__grid">
            {/* Contact Info */}
            <div className="contact__info">
              <h2>Let's talk about<br />your business.</h2>
              <p className="contact__info-desc">
                The fastest way to get started is to book a free eligibility audit.
                We'll assess your qualifications and recommend the best path forward.
              </p>

              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-arrow contact__cal-btn">
                Book a Consult
              </a>

              <div className="contact__details">
                <div className="contact__detail">
                  <Mail size={18} strokeWidth={1.5} />
                  <div>
                    <span className="contact__detail-label">Email</span>
                    <a href="mailto:admin@bytelawpartners.com">admin@bytelawpartners.com</a>
                  </div>
                </div>
                <div className="contact__detail">
                  <Linkedin size={18} strokeWidth={1.5} />
                  <div>
                    <span className="contact__detail-label">LinkedIn</span>
                    <a href="https://www.linkedin.com/in/arnav-chauhan/" target="_blank" rel="noopener noreferrer">
                      linkedin.com/in/arnav-chauhan
                    </a>
                  </div>
                </div>
                <div className="contact__detail">
                  <Clock size={18} strokeWidth={1.5} />
                  <div>
                    <span className="contact__detail-label">Response Time</span>
                    <span>Within 24 business hours</span>
                  </div>
                </div>
                <div className="contact__detail">
                  <MapPin size={18} strokeWidth={1.5} />
                  <div>
                    <span className="contact__detail-label">Serving</span>
                    <span>Businesses across the United States</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact__form-wrapper">
              {submitted ? (
                <div className="contact__success">
                  <div className="contact__success-icon">
                    <Send size={28} strokeWidth={1.5} />
                  </div>
                  <h3>Message sent.</h3>
                  <p>Thank you for reaching out. We'll review your inquiry and respond within 24 business hours.</p>
                  <button className="btn-arrow" onClick={() => { setSubmitted(false); setForm({ name: '', company: '', email: '', certification: '', message: '' }) }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact__form" onSubmit={handleSubmit}>
                  <h3>Send us a message</h3>

                  <div className="contact__field">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      required
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="company">Company Name</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Acme Industries LLC"
                      required
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@acmeindustries.com"
                      required
                    />
                  </div>

                  <div className="contact__field">
                    <label htmlFor="certification">Which certification do you need?</label>
                    <select
                      id="certification"
                      name="certification"
                      value={form.certification}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a certification...</option>
                      {certOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="contact__field">
                    <label htmlFor="message">Message <span>(optional)</span></label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your business..."
                      rows={4}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary contact__submit">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
