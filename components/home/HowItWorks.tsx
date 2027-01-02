'use client'

import { Monitor, Code2, Receipt, Rocket, Award, Trophy, GraduationCap, Sparkles } from 'lucide-react'

const steps = [
  {
    number: '1',
    label: 'STEP 1',
    title: 'Fill Out Info',
    description: "Enter your details and choose your child's camp track and weeks.",
    icon: Monitor,
  },
  {
    number: '2',
    label: 'STEP 2',
    title: 'Review & Agree',
    description: 'Read camp policies, agree to terms, and confirm pricing.',
    icon: Code2,
  },
  {
    number: '3',
    label: 'STEP 3',
    title: 'Receive Invoice',
    description: 'A Gusto invoice is sent to your email with ACH or card options.',
    icon: Receipt,
  },
  {
    number: '4',
    label: 'STEP 4',
    title: 'Get Started',
    description: 'Download the Welcome Packet and install coding software.',
    icon: Rocket,
  },
]

export default function HowItWorks() {
  return (
    <>
      {/* How Registration Works */}
      <section style={{ padding: '96px 0', background: 'var(--bg-white)' }}>
        <div className="container-app">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: 'clamp(26px, 3.5vw, 40px)',
                fontWeight: 800,
                marginBottom: '12px',
              }}
            >
              How Registration Works
            </h2>
          </div>

          <div
            className="stagger-children"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '32px',
            }}
          >
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div
                  key={step.number}
                  className="animate-fade-in"
                  style={{ textAlign: 'center' }}
                >
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'var(--bg-subtle)',
                      border: '2px solid var(--border-purple)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px',
                    }}
                  >
                    <Icon size={24} color="var(--brand-purple)" />
                  </div>

                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      color: 'var(--brand-purple)',
                      marginBottom: '8px',
                    }}
                  >
                    {step.label}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '18px',
                      fontWeight: 700,
                      marginBottom: '8px',
                    }}
                  >
                    {step.title}
                  </h3>

                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {step.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Elevate Guild Parent Brand Spotlight */}
      <section
        style={{
          padding: '72px 0',
          background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 60%, #4C1D95 100%)',
          color: 'white',
        }}
      >
        <div className="container-app">
          <div
            style={{
              maxWidth: '880px',
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 'var(--radius-full)',
                padding: '5px 14px',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#DDD6FE',
                marginBottom: '16px',
              }}
            >
              <Award size={13} />
              Part of the Elevate Guild Family
            </div>

            <h2
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: 'clamp(26px, 3.8vw, 38px)',
                fontWeight: 800,
                color: '#FFFFFF',
                marginBottom: '14px',
              }}
            >
              Elevate Guild
            </h2>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.75,
                color: 'rgba(255, 255, 255, 0.85)',
                maxWidth: '680px',
                margin: '0 auto 28px',
              }}
            >
              <strong>Elevate Guild</strong> is our broader youth achievement and development brand dedicated
              to nurturing excellence across athletics, academics, community spotlights, and technology.{' '}
              <strong>Elevate Coders Academy</strong> serves as Elevate Guild&apos;s dedicated division for
              coding, technology, AI, and computer science education.
            </p>

            {/* Elevate Guild Pillars */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              {[
                { label: 'Scholars', icon: GraduationCap, active: false },
                { label: 'Coding & AI • Elevate Coders Academy', icon: Code2, active: true },
                { label: 'Athletics', icon: Trophy, active: false },
                { label: 'Spotlights', icon: Sparkles, active: false },
              ].map((item) => {
                const PillIcon = item.icon
                return (
                  <div
                    key={item.label}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '7px',
                      padding: '8px 16px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '13px',
                      fontWeight: item.active ? 700 : 500,
                      background: item.active ? '#7C3AED' : 'rgba(255, 255, 255, 0.09)',
                      border: item.active
                        ? '1px solid #C4B5FD'
                        : '1px solid rgba(255, 255, 255, 0.16)',
                      color: '#FFFFFF',
                    }}
                  >
                    <PillIcon size={14} color={item.active ? '#EDE9FE' : '#C4B5FD'} />
                    {item.label}
                  </div>
                )
              })}
            </div>

            <div style={{ marginTop: '24px' }}>
              <a
                href="https://www.instagram.com/elevateaguild/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  transition: 'all var(--transition-fast)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                Follow @elevateaguild on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
