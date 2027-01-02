'use client'

import { Brain, Code2, Layers, Lightbulb, Rocket, Users, Sparkles, ArrowRight } from 'lucide-react'

const pathwayStages = [
  {
    step: 'STAGE 1',
    cadence: 'Multi-Session Track',
    title: 'Core Coding & Game Systems',
    description:
      'Build rock-solid computational thinking through hands-on visual coding and progressive game engineering.',
    milestones: [
      'Coding Foundations & Game Logic',
      'Core Game Builders (Clones, Timers & Events)',
      'Pro Game Studio (State Machines, Grids & Systems)',
    ],
    icon: Code2,
    accent: '#059669',
    bg: '#ECFDF5',
    border: '#A7F3D0',
  },
  {
    step: 'STAGE 2',
    cadence: '3 Progressive Levels',
    title: 'Python Programming',
    description:
      'Graduate smoothly into real-world text coding with Python across structured, step-by-step mastery levels.',
    milestones: [
      'Python Basics: Syntax, Variables & Loops',
      'Intermediate: Functions, Data & Debugging',
      'Advanced: Object-Oriented Design & APIs',
    ],
    icon: Sparkles,
    accent: '#2563EB',
    bg: '#EFF6FF',
    border: '#BFDBFE',
  },
  {
    step: 'STAGE 3',
    cadence: 'Multi-Session Track',
    title: 'App Design & Development',
    description:
      'Break down everything that goes into real software across focused 8-week sessions—one layer at a time.',
    milestones: [
      'UI & Front-End: Screens & User Experience',
      'Data & Logic: Inputs, Storage & App Architecture',
      'Testing & Launch: Shipping Working Applications',
    ],
    icon: Layers,
    accent: '#D97706',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
  {
    step: 'STAGE 4',
    cadence: 'Multi-Session Track',
    title: 'Build with AI & Innovate',
    description:
      'Combine full application skills with Artificial Intelligence to create real AI products and lead the future.',
    milestones: [
      'AI Foundations: How Models Work Under the Hood',
      'AI Applications: Integrating AI into Real Software',
      'Innovation & Entrepreneurship: Pitching & Launching',
    ],
    icon: Brain,
    accent: '#7C3AED',
    bg: '#F5F3FF',
    border: '#DDD6FE',
  },
]

const leadershipPillars = [
  {
    title: 'Leadership & Voice',
    description:
      'Students pitch their ideas, present live demos at our Studio Showcases, and build the confidence to lead technical teams.',
    icon: Rocket,
    color: '#7C3AED',
    bg: '#F3E8FF',
  },
  {
    title: 'Collaboration',
    description:
      'Through peer playtesting, bug-hunting, and group problem-solving, kids learn how real engineering teams communicate and win together.',
    icon: Users,
    color: '#0D9488',
    bg: '#CCFBF1',
  },
  {
    title: 'Creative Thinking',
    description:
      'Coding is a creative superpower. We challenge students to think outside the box, iterate boldly, and turn raw imagination into working software.',
    icon: Lightbulb,
    color: '#D97706',
    bg: '#FEF3C7',
  },
  {
    title: 'Entrepreneurial Mindset',
    description:
      'We prepare kids not just to fill future jobs, but to invent AI-powered products, launch ventures, and create opportunities for others.',
    icon: Brain,
    color: '#2563EB',
    bg: '#DBEAFE',
  },
]

export default function AboutUsSection() {
  return (
    <section
      id="about"
      style={{
        padding: '96px 0',
        background: 'var(--bg-base)',
        scrollMarginTop: '80px',
      }}
    >
      <div className="container-app">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 56px' }}>
          <span
            style={{
              display: 'inline-block',
              background: '#EDE9FE',
              color: '#5B21B6',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '4px 14px',
              borderRadius: 'var(--radius-full)',
              marginBottom: '14px',
            }}
          >
            About Elevate Coders Academy
          </span>
          <h2
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              lineHeight: 1.15,
              marginBottom: '18px',
              color: 'var(--text-primary)',
            }}
          >
            Building the Next Generation of{' '}
            <span className="text-gradient">Innovators, Leaders &amp; Entrepreneurs</span>
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: '16px',
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            At Elevate Coders Academy, we believe <strong>Artificial Intelligence is the future</strong>, and
            truly mastering AI starts with a deep, core understanding of how code and software work. Our
            mission is to guide young learners step by step from foundational coding logic to{' '}
            <strong>Python</strong>, into building <strong>practical applications</strong>, and onward into{' '}
            <strong>AI</strong>. Along the way, we empower them to create their own intelligent products and
            even launch the next wave of AI businesses and careers for others.
          </p>
        </div>

        {/* 4-Stage Multi-Session Progression Pathway */}
        <p
          style={{
            textAlign: 'center',
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--text-muted)',
            marginBottom: '20px',
          }}
        >
          Each stage unfolds across progressive 8-week sessions so students master every level at a comfortable, age-appropriate pace.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            marginBottom: '48px',
          }}
        >
          {pathwayStages.map((stage, idx) => {
            const Icon = stage.icon
            return (
              <div
                key={stage.step}
                className="card"
                style={{
                  padding: '26px',
                  background: 'var(--bg-white)',
                  border: `1.5px solid ${stage.border}`,
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: stage.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={21} color={stage.accent} />
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '11px',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        color: stage.accent,
                        background: stage.bg,
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                      }}
                    >
                      {stage.step}
                    </span>
                    <div style={{ fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)', marginTop: '4px' }}>
                      {stage.cadence}
                    </div>
                  </div>
                </div>

                <h3
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontSize: '18px',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    marginBottom: '8px',
                  }}
                >
                  {stage.title}
                </h3>

                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 14px 0' }}>
                  {stage.description}
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 16px 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    flex: 1,
                  }}
                >
                  {stage.milestones.map((m) => (
                    <li
                      key={m}
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-primary)',
                        lineHeight: 1.45,
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '7px',
                      }}
                    >
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: stage.accent,
                          marginTop: '6px',
                          flexShrink: 0,
                        }}
                      />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                {idx < pathwayStages.length - 1 && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: stage.accent,
                    }}
                  >
                    Next Stage <ArrowRight size={13} />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* More Than Code Callout + 4 Pillars */}
        <div
          style={{
            background: 'var(--bg-white)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-xl)',
            padding: '40px 32px',
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px' }}>
            <h3
              style={{
                fontFamily: 'Outfit, sans-serif',
                fontSize: 'clamp(22px, 3vw, 30px)',
                fontWeight: 800,
                marginBottom: '10px',
                color: 'var(--text-primary)',
              }}
            >
              We Teach More Than Code
            </h3>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
              Great builders aren&apos;t defined by syntax alone. Every session is designed to nurture the
              human skills that turn young coders into confident creators, problem-solvers, and leaders.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '20px',
            }}
          >
            {leadershipPillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  style={{
                    padding: '22px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--bg-base)',
                    border: '1px solid var(--border-light)',
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: pillar.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '14px',
                    }}
                  >
                    <Icon size={20} color={pillar.color} />
                  </div>
                  <h4
                    style={{
                      fontFamily: 'Outfit, sans-serif',
                      fontSize: '16px',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      marginBottom: '8px',
                    }}
                  >
                    {pillar.title}
                  </h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
