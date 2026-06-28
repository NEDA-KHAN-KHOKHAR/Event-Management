import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About',     href: '#about' },
  { label: 'Agenda',    href: '#agenda' },
  { label: 'Speakers',  href: '#speakers' },
  { label: 'Sponsors',  href: '#sponsors' },
  { label: 'Venue',     href: '#venue' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleScroll = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav id="mainNav" className={scrolled ? 'scrolled' : ''}>
      <div className="container d-flex align-items-center justify-content-between">
        {/* Brand */}
        <a href="#hero" className="d-flex flex-column text-decoration-none" onClick={e => handleScroll(e, '#hero')}>
          <span className="nav-brand-text">CONVENTIONX</span>
          <span className="nav-brand-sub">Lorem Ipsum Convention 2026</span>
        </a>

        {/* Desktop Links */}
        <div className="d-none d-xl-flex align-items-center gap-1">
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href} className="nav-link-custom" onClick={e => handleScroll(e, l.href)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta-btn ms-2" onClick={e => handleScroll(e, '#contact')}>
            Register Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="d-xl-none navbar-toggler border-0"
          style={{ background: 'transparent', color: '#fff' }}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="d-xl-none" style={{ background: 'rgba(7,21,36,0.97)', padding: '16px 0' }}>
          <div className="container d-flex flex-column gap-2">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} className="nav-link-custom" onClick={e => handleScroll(e, l.href)}>
                {l.label}
              </a>
            ))}
            <a href="#contact" className="nav-cta-btn mt-2 text-center" onClick={e => handleScroll(e, '#contact')}>
              Register Now
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
