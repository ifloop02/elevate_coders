'use client'

import Link from 'next/link'
import { Zap, ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'

const WINTER_THEME = true

const snowflakes = [
  { left: '4%', size: 26, duration: '11s', delay: '0s', opacity: 0.6, drift: '18px', glyph: '❄' },
  { left: '10%', size: 18, duration: '14s', delay: '-3s', opacity: 0.5, drift: '-14px', glyph: '❅' },
  { left: '16%', size: 30, duration: '12.5s', delay: '-6s', opacity: 0.55, drift: '22px', glyph: '❄' },
  { left: '22%', size: 20, duration: '15s', delay: '-2s', opacity: 0.45, drift: '-18px', glyph: '❆' },
  { left: '28%', size: 16, duration: '10.5s', delay: '-8s', opacity: 0.5, drift: '12px', glyph: '❅' },
  { left: '34%', size: 28, duration: '13.5s', delay: '-4s', opacity: 0.5, drift: '-20px', glyph: '❄' },
  { left: '41%', size: 20, duration: '16s', delay: '-1s', opacity: 0.45, drift: '16px', glyph: '❆' },
  { left: '47%', size: 24, duration: '11.5s', delay: '-9s', opacity: 0.55, drift: '-12px', glyph: '❄' },
  { left: '53%', size: 18, duration: '14.5s', delay: '-5s', opacity: 0.5, drift: '20px', glyph: '❅' },
  { left: '59%', size: 32, duration: '13s', delay: '-7s', opacity: 0.6, drift: '-22px', glyph: '❄' },
  { left: '65%', size: 22, duration: '15.5s', delay: '-2.5s', opacity: 0.45, drift: '14px', glyph: '❅' },
  { left: '71%', size: 28, duration: '12s', delay: '-10s', opacity: 0.6, drift: '-16px', glyph: '❄' },
  { left: '77%', size: 20, duration: '14s', delay: '-4.5s', opacity: 0.5, drift: '18px', glyph: '❆' },
  { left: '83%', size: 32, duration: '11s', delay: '-6.5s', opacity: 0.65, drift: '-20px', glyph: '❄' },
  { left: '89%', size: 24, duration: '15s', delay: '-1.5s', opacity: 0.55, drift: '15px', glyph: '❆' },
  { left: '95%', size: 26, duration: '13s', delay: '-8.5s', opacity: 0.6, drift: '-15px', glyph: '❄' },
  { left: '13%', size: 22, duration: '17s', delay: '-11s', opacity: 0.4, drift: '16px', glyph: '❅' },
  { left: '38%', size: 26, duration: '16.5s', delay: '-12s', opacity: 0.45, drift: '-18px', glyph: '❄' },
  { left: '62%', size: 22, duration: '17.5s', delay: '-3.5s', opacity: 0.45, drift: '20px', glyph: '❆' },
  { left: '86%', size: 20, duration: '16s', delay: '-9.5s', opacity: 0.5, drift: '-14px', glyph: '❅' },
]

const stats = [
  { value: '7–12', label: 'Age Range' },
  { value: '$155', label: 'Full 8 Weeks' },
  { value: '8', label: 'Winter Weeks' },
]

export default function HeroSection() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      className="hero-gradient"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px 0 60px',
        background: WINTER_THEME
          ? 'linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 48%, #ECFEFF 100%)'
          : undefined,
      }}
    >
      {/* Winter Snowfall Layer */}
      {WINTER_THEME && (
        <div
          aria-hidden="true"
          className="winter-snow-layer"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
            zIndex: 1,
          }}
        >
          {snowflakes.map((flake, i) => (
            <span
              key={i}
              className="winter-snowflake"
              style={{
                left: flake.left,
                fontSize: `${flake.size}px`,
                opacity: flake.opacity,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                ['--snow-drift' as string]: flake.drift,
              }}
            >
              {flake.glyph}
            </span>
          ))}
        </div>
      )}

      <div className="container-app" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            maxWidth: '640px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 600ms ease, transform 600ms ease',
          }}
        >
          {/* Announcement pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(124,58,237,0.08)',
              border: '1px solid rgba(124,58,237,0.18)',
              borderRadius: 'var(--radius-full)',
              padding: '6px 14px',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--brand-purple)',
              marginBottom: '28px',
            }}
          >
            <Zap size={13} fill="currentColor" />
            Winter 2027 Registration Open — Starts January 28th
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(38px, 5.5vw, 64px)',
              fontWeight: 900,
              lineHeight: 1.1,
              color: 'var(--text-primary)',
              marginBottom: '22px',
            }}
          >
            Where Young{' '}
            <span className="text-gradient">Coders</span>
            <br />
            Build the Future
          </h1>

          {/* Subheadline */}
          <p
            style={{
              fontSize: '17px',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: '36px',
              maxWidth: '480px',
            }}
          >
            8-week Winter coding program for ages 7–12. Every Thursday starting January 28th (no class February 11th).
            From Core Game Builders to Pro Game Studio, your child advances to the next phase of real programming skills
            in a supportive, inclusive environment.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link href="/register" className="btn btn-primary btn-lg">
              Register Your Child
              <ArrowRight size={18} />
            </Link>
            <a
              href="#tracks"
              className="btn btn-secondary btn-lg"
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById('tracks')
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                } else {
                  window.location.hash = '#tracks'
                }
              }}
            >
              View Program Tracks
            </a>
          </div>

          {/* About Us & Mission link */}
          <div style={{ marginTop: '20px' }}>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                const el = document.getElementById('about')
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
                } else {
                  window.location.hash = '#about'
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '15px',
                fontWeight: 600,
                color: 'var(--brand-purple)',
                textDecoration: 'none',
              }}
            >
              Learn more about us and our mission
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginTop: '52px',
              flexWrap: 'wrap',
            }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.8)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px 24px',
                  minWidth: '110px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 800,
                    fontSize: '22px',
                    color: 'var(--text-primary)',
                  }}
                >
                  {s.value}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background decorative orbs */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '5%',
          right: '20%',
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: WINTER_THEME
            ? 'radial-gradient(circle, rgba(56,189,248,0.14) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(20,184,166,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <style jsx>{`
        .winter-snowflake {
          position: absolute;
          top: -28px;
          color: #60A5FA;
          text-shadow: 0 0 8px rgba(147, 197, 253, 0.85), 0 0 2px rgba(255, 255, 255, 0.9);
          user-select: none;
          will-change: transform;
          animation-name: winterSnowFall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes winterSnowFall {
          0% {
            transform: translate3d(0, -10px, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(var(--snow-drift, 16px), 48vh, 0) rotate(180deg);
          }
          100% {
            transform: translate3d(0, 105vh, 0) rotate(360deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .winter-snowflake {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </section>
  )
}
