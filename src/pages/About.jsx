import {
  ShieldCheck,
  BookOpen,
  Globe2,
  Lock,
  Award,
  Target,
  Heart,
} from 'lucide-react'
import './About.css'

const CALENDLY_URL = 'https://calendly.com'

const values = [
  {
    icon: ShieldCheck,
    title: 'Legal Integrity',
    desc: 'Every action we take is grounded in legal ethics and professional responsibility.',
  },
  {
    icon: Lock,
    title: 'Client Confidentiality',
    desc: 'Your business information is protected with the highest standards of data security.',
  },
  {
    icon: Target,
    title: 'Results-Driven',
    desc: 'We measure our success by yours — our 99% approval rate speaks for itself.',
  },
  {
    icon: Heart,
    title: 'Client-First',
    desc: 'We treat every client\'s certification journey as if it were our own business.',
  },
]

const testimonials = [
  {
    text: 'Quality Certifications took a complex certification process and made it seamless. They translated government requirements into plain language, kept the timeline on track, and delivered exactly when they said they would.',
    name: 'Amir Nazari',
    role: 'MBE Certified Business Owner',
    initials: 'AN',
  },
  {
    text: 'Very happy that our company started using Quality Certifications to handle our DBE and WBE applications. They protect what matters and keep deals moving. Their team understands the legal landscape.',
    name: 'Jane Austen',
    role: 'WBE & DBE Certified',
    initials: 'JA',
  },
]

export default function About() {
  return (
    <div className="page-transition">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">About Us</span>
          <h1>
            The team behind<br />
            your success.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="section about-story">
        <div className="container">
          <div className="about-story__grid">
            <div className="about-story__content">
              <span className="section-label">Our Story</span>
              <h2>Built on legal expertise,<br />driven by results.</h2>
              <p>
                Quality Certifications was founded with a singular mission: to help US businesses
                unlock the trillions of dollars in government contracts set aside for certified
                minority, women-owned, and disadvantaged businesses.
              </p>
              <p>
                As a specialized division of <strong>ByteLaw Partners</strong>, we bring the rigor
                and ethical standards of a legal practice to the certification consulting space.
                While others rely on virtual assistants and templates, we deploy qualified advocates
                who understand both the letter and spirit of government requirements.
              </p>
            </div>
            <div className="about-story__highlights">
              <div className="about-story__highlight">
                <Globe2 size={18} strokeWidth={1.5} />
                <div>
                  <h4>Cross-Border Expertise</h4>
                  <p>Indian Advocates with deep knowledge of US federal and state requirements.</p>
                </div>
              </div>
              <div className="about-story__highlight">
                <BookOpen size={18} strokeWidth={1.5} />
                <div>
                  <h4>Legal Foundation</h4>
                  <p>Backed by ByteLaw Partners — every process follows legal best practices.</p>
                </div>
              </div>
              <div className="about-story__highlight">
                <Award size={18} strokeWidth={1.5} />
                <div>
                  <h4>Proven Track Record</h4>
                  <p>500+ certifications secured with a 99% success rate.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section about-team">
        <div className="container">
          <div className="about-team__layout">
            <div className="about-team__left">
              <span className="section-label">Leadership</span>
              <h2>Meet our lead.</h2>
            </div>
            <div className="about-team__card">
              <div className="about-team__photo">
                <span>AC</span>
              </div>
              <div className="about-team__info">
                <h3>Arnav Chauhan</h3>
                <span className="about-team__role">Lead Consultant & Advocate</span>
                <p>
                  Arnav leads Quality Certifications with a passion for helping businesses access
                  government opportunities. With a background in law and deep understanding of US
                  certification programs, he has overseen hundreds of successful applications.
                </p>
                <div className="about-team__links">
                  <a href="https://www.linkedin.com/in/arnav-chauhan/" target="_blank" rel="noopener noreferrer" className="btn-arrow">
                    LinkedIn Profile
                  </a>
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Schedule a Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section about-testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Testimonials</span>
            <h2>Client satisfaction<br />is our north star.</h2>
          </div>
          <div className="about-testimonials__grid">
            {testimonials.map((t, i) => (
              <div className="about-testimonials__card" key={i}>
                <p className="about-testimonials__text">{t.text}</p>
                <div className="about-testimonials__author">
                  <div className="about-testimonials__avatar">
                    <span>{t.initials}</span>
                  </div>
                  <div>
                    <span className="about-testimonials__name">{t.name}</span>
                    <span className="about-testimonials__position">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="section-label">What Guides Us</span>
            <h2>Our core values.</h2>
          </div>
          <div className="about-values__grid">
            {values.map((v) => (
              <div className="about-values__card" key={v.title}>
                <div className="about-values__icon">
                  <v.icon size={18} strokeWidth={1.5} />
                </div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
