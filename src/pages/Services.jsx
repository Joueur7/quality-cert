import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  Users,
  HandshakeIcon,
  Building2,
  Landmark,
  Search,
  FileText,
  ShieldCheck,
  ArrowRight,
  Circle,
} from 'lucide-react'
import './Services.css'

const CALENDLY_URL = 'https://calendly.com'

const certifications = [
  {
    icon: BadgeCheck,
    title: 'Minority Business Enterprise (MBE)',
    desc: 'Certification for businesses owned and operated by minority individuals. Unlock access to corporate and government supplier diversity programs.',
    benefits: ['Corporate supplier programs', 'Government set-asides', 'Networking opportunities'],
  },
  {
    icon: Users,
    title: "Women's Business Enterprise (WBE)",
    desc: 'Certification for women-owned businesses. Gain preferential access to contracts with government agencies and Fortune 500 companies.',
    benefits: ['Federal procurement preference', 'Fortune 500 supplier programs', 'Exclusive bid access'],
  },
  {
    icon: HandshakeIcon,
    title: 'Disadvantaged Business Enterprise (DBE)',
    desc: 'Certification for socially and economically disadvantaged small business owners seeking government transportation contracts.',
    benefits: ['DOT-funded contracts', 'State/local projects', 'Airport & transit contracts'],
  },
  {
    icon: Building2,
    title: 'SBA 8(a) Program',
    desc: 'The SBA 8(a) Business Development Program provides assistance to socially and economically disadvantaged firms.',
    benefits: ['Sole-source contracts up to $4M', 'Mentorship programs', 'Joint venture eligibility'],
  },
  {
    icon: Landmark,
    title: 'GSA Schedule',
    desc: 'Get listed on the GSA Schedule — the federal government\'s premier contracting vehicle used by all agencies.',
    benefits: ['Access to all federal agencies', 'Multi-year contract terms', 'Streamlined ordering'],
  },
]

const growthServices = [
  {
    title: 'RFP/Bid Monitoring',
    desc: 'We continuously monitor government portals, SAM.gov, and agency websites to identify relevant contract opportunities tailored to your business.',
    highlight: 'Finding the contracts',
  },
  {
    title: 'Proposal Writing & Submission',
    desc: 'Our team crafts compelling, compliant proposals that meet all technical and formatting requirements — maximizing your chances of winning.',
    highlight: 'Writing the bids',
  },
  {
    title: 'Compliance Strategy',
    desc: 'Stay ahead of regulatory changes with ongoing compliance monitoring, document management, and renewal support for all your certifications.',
    highlight: 'Maintaining your status',
  },
]

const certNames = ['Contracts', 'Corporate', 'Employment', 'Disputes', 'Compliance']

export default function Services() {
  return (
    <div className="page-transition">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Our Services</span>
          <h1>
            You run the company.<br />
            We handle the certifications.
          </h1>
        </div>
      </section>

      {/* Overview — Clause asymmetric: sidebar + featured card */}
      <section className="section svc-overview">
        <div className="container">
          <div className="svc-overview__layout">
            <div className="svc-overview__sidebar">
              {certNames.map((name, i) => (
                <div className={`svc-overview__sidebar-item ${i === 0 ? 'svc-overview__sidebar-item--active' : ''}`} key={name}>
                  {name}
                </div>
              ))}
            </div>
            <div className="svc-overview__main">
              <div className="svc-overview__featured">
                <div className="svc-overview__featured-label">Faster approvals.</div>
                <p>
                  We prepare, review, and submit government certification
                  applications with precision. Documentation that meets every
                  requirement and protects your interests.
                </p>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-arrow">
                  Discover More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section svc-certs">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Certifications</span>
            <h2>Getting the status<br />your business deserves.</h2>
          </div>
          <div className="svc-certs__grid">
            {certifications.map((cert) => (
              <div className="svc-certs__card" key={cert.title}>
                <div className="svc-certs__card-header">
                  <cert.icon size={18} strokeWidth={1.5} />
                  <h3>{cert.title}</h3>
                </div>
                <p>{cert.desc}</p>
                <ul className="svc-certs__benefits">
                  {cert.benefits.map((b) => (
                    <li key={b}><ArrowRight size={11} /> {b}</li>
                  ))}
                </ul>
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-arrow svc-certs__link">
                  Check Eligibility
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Services */}
      <section className="section svc-growth">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Growth Services</span>
            <h2>Winning the contracts<br />after you're certified.</h2>
          </div>
          <div className="svc-growth__grid">
            {growthServices.map((svc) => (
              <div className="svc-growth__card" key={svc.title}>
                <span className="svc-growth__badge">{svc.highlight}</span>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </div>
            ))}
          </div>
          <div className="svc-growth__cta">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book Free Eligibility Audit
            </a>
            <Link to="/contact" className="btn-arrow">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
