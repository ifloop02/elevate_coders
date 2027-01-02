'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-light)',
        background: 'var(--bg-white)',
        padding: '32px 0',
        marginTop: 'auto',
      }}
    >
      <div
        className="container-app"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <img
            src="/logo.png"
            alt="Elevate Coders logo"
            width={24}
            height={24}
            style={{ borderRadius: '4px', objectFit: 'contain' }}
            onError={(e) => {
              ;(e.target as HTMLImageElement).style.display = 'none'
            }}
          />
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)' }}>
            Elevate <span style={{ color: 'var(--brand-purple)' }}>Coders Academy</span>
          </span>
          <span style={{ color: 'var(--border-light)' }}>•</span>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            An <span style={{ color: 'var(--brand-purple)' }}>Elevate Guild</span> Program
          </span>
        </div>

        <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
          <span>© 2027 Elevate Coders. All rights reserved.</span>
          <span>|</span>
          <Link
            href="/privacy"
            style={{ color: 'var(--text-secondary)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            Privacy Policy
          </Link>
          <span>|</span>
          <Link
            href="/terms"
            style={{ color: 'var(--text-secondary)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
          >
            Terms of Use &amp; Camp Policies
          </Link>
          <span>|</span>
          <a
            href="https://www.instagram.com/elevateaguild/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              color: 'var(--brand-purple)',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            @elevateaguild
          </a>
        </div>

        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
          California Educational Services — 0% Sales Tax (Cal. Rev. & Tax. Code §6361)
        </div>
      </div>
    </footer>
  )
}
