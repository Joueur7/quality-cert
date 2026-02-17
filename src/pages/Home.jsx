import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ShieldCheck,
  Lock,
  TrendingUp,
  MessageSquare,
  FolderOpen,
  FileCheck,
  Award,
  Scale,
  Play,
  Layers,
  Minus,
} from 'lucide-react'
import './Home.css'

const CALENDLY_URL = 'https://calendly.com'

const trustItems = [
  { icon: Scale, text: 'Advocate-Led Process' },
  { icon: Lock, text: 'Bank-Grade Security' },
  { icon: TrendingUp, text: '99% Success Rate' },
]

const steps = [
  {
    num: '01',
    title: 'Consult',
    desc: 'We assess your eligibility and identify the right certifications for your business.',
  },
  {
    num: '02',
    title: 'Collect',
    desc: 'Our team gathers and prepares all required documentation on your behalf.',
  },
  {
    num: '03',
    title: 'Apply',
    desc: 'We submit your applications with precision, ensuring full compliance.',
  },
  {
    num: '04',
    title: 'Approve',
    desc: 'You receive certifications and access exclusive government contracts.',
  },
]

const commitments = [
  { icon: Play, title: 'Fast and clear\ncommunication' },
  { icon: Layers, title: 'Digitization\nsaves money' },
  { icon: Minus, title: 'Dedicated\naccount manager' },
]

const reasons = [
  {
    title: 'Legal Experts, Not Virtual Assistants',
    desc: 'Our team is led by qualified advocates who understand the legal intricacies of government certifications inside and out.',
  },
  {
    title: 'Dedicated Account Management',
    desc: 'A single point of contact who manages your entire certification journey from start to finish.',
  },
  {
    title: '99% Success Rate',
    desc: 'Our meticulous approach to documentation and compliance delivers industry-leading approval rates.',
  },
  {
    title: 'End-to-End Support',
    desc: 'From eligibility assessment to post-certification compliance — we handle everything.',
  },
]

export default function Home() {
  return (
    <div className="page-transition">
      {/* Hero */}
      <section className="hero">
        <div className="hero__glow" />
        <div className="container hero__inner">
          <div className="hero__content">
            <h1 className="hero__title">
              Unlock Government<br />
              <span className="hero__title-accent">Contracts.</span>
            </h1>
            <p className="hero__subtitle">
              We handle your MBE, WBE, DBE, 8(a) &amp; GSA Certifications.<br />
              You win the business.
            </p>
            <div className="hero__actions">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Book Free Eligibility Audit
              </a>
              <Link to="/services" className="btn-arrow">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-num">500+</span>
              <span className="hero__stat-label">Certifications</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-num">99%</span>
              <span className="hero__stat-label">Success Rate</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-num">$2B+</span>
              <span className="hero__stat-label">Contracts Unlocked</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-strip">
        <div className="container">
          <div className="trust-strip__inner">
            {trustItems.map((item) => (
              <div className="trust-strip__item" key={item.text}>
                <div className="trust-strip__icon-box">
                  <item.icon size={18} strokeWidth={1.5} />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="section commitments">
        <div className="container">
          <div className="commitments__layout">
            <div className="commitments__header">
              <span className="section-label">Our Promise</span>
              <h2>
                Commitments<br />you can rely on.
              </h2>
            </div>
            <div className="commitments__grid">
              {commitments.map((item) => (
                <div className="commitments__item" key={item.title}>
                  <div className="commitments__icon-box">
                    <item.icon size={18} strokeWidth={1.5} />
                  </div>
                  <p>{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section process">
        <div className="container">
          <div className="section-header">
            <span className="section-label">How It Works</span>
            <h2 className="section-title">
              Our proven 4-step<br />process.
            </h2>
          </div>
          <div className="process__grid">
            {steps.map((step) => (
              <div className="process__step" key={step.num}>
                <span className="process__step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section why-us">
        <div className="container">
          <div className="why-us__layout">
            <div className="why-us__left">
              <span className="section-label">Why Us</span>
              <h2>
                Legal expertise.<br />
                Real results.
              </h2>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-arrow">
                Book a Consult
              </a>
            </div>
            <div className="why-us__right">
              {reasons.map((r, i) => (
                <div className="why-us__card" key={r.title}>
                  <div className="why-us__card-num">{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section cta-banner">
        <div className="container">
          <div className="cta-banner__inner">
            <h2>Ready to get certified?</h2>
            <p>Book a free eligibility audit and discover which certifications your business qualifies for.</p>
            <div className="cta-banner__actions">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Book Free Eligibility Audit
              </a>
              <Link to="/services" className="btn-arrow">
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
