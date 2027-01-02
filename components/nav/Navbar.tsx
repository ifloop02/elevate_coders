'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Zap, Menu, X } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home', sectionId: null },
  { href: '/#about', label: 'About Us', sectionId: 'about' },
  { href: '/#tracks', label: 'Tracks', sectionId: 'tracks' },
  { href: '/#schedule', label: 'Schedule', sectionId: 'schedule' },
  { href: '/register', label: 'Register', sectionId: null },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeHash, setActiveHash] = useState<string>('/')

  useEffect(() => {
    if (pathname !== '/') return

    const sections = [
      { id: 'about', href: '/#about' },
      { id: 'tracks', href: '/#tracks' },
      { id: 'schedule', href: '/#schedule' },
    ]

    const updateActiveSection = () => {
      const scrollY = window.scrollY
      if (scrollY < 160) {
        setActiveHash('/')
        return
      }

      let current = '/'
      for (const sec of sections) {
        const el = document.getElementById(sec.id)
        if (el) {
          const top = el.getBoundingClientRect().top
          if (top <= 160) {
            current = sec.href
          }
        }
      }
      setActiveHash(current)
    }

    const onHashChange = () => {
      const h = window.location.hash
      if (h === '#about' || h === '#tracks' || h === '#schedule') {
        setActiveHash(`/${h}`)
      } else {
        updateActiveSection()
      }
    }

    onHashChange()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [pathname])

  const isLinkActive = (href: string) => {
    if (pathname !== '/') return pathname === href
    return activeHash === href
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: (typeof navLinks)[number]) => {
    setMobileOpen(false)
    if (pathname === '/' && (link.href === '/' || link.sectionId)) {
      e.preventDefault()
      setActiveHash(link.href)
      if (link.sectionId) {
        const el = document.getElementById(link.sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          window.history.replaceState(null, '', link.href)
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        window.history.replaceState(null, '', '/')
      }
    }
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: 'rgba(255, 255, 255, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-light)',
        boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
      }}
    >
      <div
        className="container-app"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
          }}
        >
          {/* Real EC logo — place your logo at public/logo.png */}
          <img
            src="/logo.png"
            alt="Elevate Coders logo"
            width={38}
            height={38}
            style={{ borderRadius: '8px', objectFit: 'contain' }}
            onError={(e) => {
              // Fallback: hide broken image and show text only
              ; (e.target as HTMLImageElement).style.display = 'none'
            }}
          />
          <span
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 700,
              fontSize: '18px',
              color: 'var(--text-primary)',
            }}
          >
            Elevate{' '}
            <span style={{ color: 'var(--brand-purple)' }}>Coders Academy</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
          className="hidden-mobile"
        >
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '14px',
                  fontWeight: isActive ? 600 : 500,
                  textDecoration: 'none',
                  transition: 'all var(--transition-fast)',
                  background: isActive ? 'var(--bg-subtle)' : 'transparent',
                  color: isActive ? 'var(--brand-purple)' : 'var(--text-secondary)',
                }}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a
            href="https://www.instagram.com/elevateaguild/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Elevate Guild on Instagram"
            title="Follow @elevateaguild on Instagram"
            className="hidden-mobile"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-full)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-light)',
              background: 'var(--bg-white)',
              textDecoration: 'none',
              transition: 'all var(--transition-fast)',
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <Link
            href="/register"
            className="btn btn-primary btn-sm hidden-mobile"
          >
            <Zap size={14} />
            Enroll Now
          </Link>

          {/* Mobile hamburger */}
          <button
            className="show-mobile"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              color: 'var(--text-primary)',
            }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid var(--border-light)',
            padding: '12px 24px 16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            background: 'white',
          }}
        >
          {navLinks.map((link) => {
            const isActive = isLinkActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '15px',
                  fontWeight: isActive ? 600 : 500,
                  textDecoration: 'none',
                  background: isActive ? 'var(--bg-subtle)' : 'transparent',
                  color: isActive ? 'var(--brand-purple)' : 'var(--text-primary)',
                }}
              >
                {link.label}
              </Link>
            )
          })}
          <a
            href="https://www.instagram.com/elevateaguild/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              fontSize: '15px',
              fontWeight: 500,
              textDecoration: 'none',
              color: 'var(--brand-purple)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            Instagram (@elevateaguild)
          </a>
          <Link
            href="/register"
            onClick={() => setMobileOpen(false)}
            className="btn btn-primary"
            style={{ marginTop: '8px', justifyContent: 'center' }}
          >
            <Zap size={14} />
            Enroll Now
          </Link>
        </div>
      )}

      <style jsx>{`
        @media (min-width: 640px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 639px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
