'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Calendar, Zap, Clock } from 'lucide-react'
import { WINTER_CORE_SESSIONS, WINTER_PRO_SESSIONS, SessionInfo } from '@/lib/curriculum'

function VerticalLevelDots({ filledCount, color, label }: { filledCount: number; color: string; label: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4px',
        paddingTop: '2px',
        flexShrink: 0,
      }}
      title={`${label} (${filledCount} out of 10 level dots filled from bottom)`}
    >
      <span style={{ fontSize: '9px', fontWeight: 800, color, marginBottom: '2px' }}>{label}</span>
      {Array.from({ length: 10 }).map((_, index) => {
        const isFilled = index >= 10 - filledCount
        return (
          <div
            key={index}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: isFilled ? color : 'transparent',
              border: isFilled ? 'none' : `1.5px solid ${color}50`,
              boxShadow: isFilled ? `0 0 6px ${color}60` : 'none',
              transition: 'all 300ms ease',
            }}
          />
        )
      })}
    </div>
  )
}

export default function SchedulePreview() {
  const [selectedLevel, setSelectedLevel] = useState<'CORE' | 'PRO'>('CORE')

  const isCore = selectedLevel === 'CORE'
  const activeWeeks: SessionInfo[] = isCore ? WINTER_CORE_SESSIONS : WINTER_PRO_SESSIONS
  const brandColor = isCore ? '#059669' : '#7C3AED'

  return (
    <section
      id="schedule"
      style={{
        padding: '96px 0',
        background: 'var(--bg-base)',
        scrollMarginTop: '80px',
      }}
    >
      <div className="container-app">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span
            style={{
              display: 'inline-block',
              background: '#EDE9FE',
              color: '#5B21B6',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              marginBottom: '12px',
            }}
          >
            Winter 2027 Schedule
          </span>
          <h2
            style={{
              fontFamily: 'Outfit, sans-serif',
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              marginBottom: '12px',
            }}
          >
            8-Week Thursday Coding Programs
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '660px', margin: '0 auto' }}>
            Starts <strong>January 28, 2027</strong> (no class <strong>February 11th</strong> — resumes Feb 18th at the same time). Both classes run for 8 Thursdays. Complete 8-week program tuition is <strong>$155</strong>.
          </p>
        </div>

        {/* Thursday Class Slots Callout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          {/* Class 1 — Core Game Builders (2 green dots filled at bottom) */}
          <div
            onClick={() => setSelectedLevel('CORE')}
            style={{
              padding: '28px',
              background: isCore ? 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)' : 'var(--bg-white)',
              border: `2px solid ${isCore ? '#10B981' : 'var(--border-light)'}`,
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              gap: '20px',
              alignItems: 'flex-start',
              cursor: 'pointer',
              transition: 'all 300ms ease',
              boxShadow: isCore ? '0 4px 20px rgba(16,185,129,0.15)' : 'none',
            }}
          >
            <VerticalLevelDots filledCount={2} color="#059669" label="CORE" />

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#065F46' }}>
                <Clock size={18} />
                <span style={{ fontWeight: 700, fontSize: '15px' }}>5:30 PM – 6:30 PM (Every Thursday)</span>
              </div>
              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 800, color: '#065F46', marginBottom: '8px' }}>
                🟢 Core Game Builders (Next-Step Foundations)
              </h3>
              <p style={{ fontSize: '14px', color: '#047857', lineHeight: 1.6, margin: 0 }}>
                Designed for younger coders advancing to the next phase (ages 7–12). Strengthens core coding logic with all-new games covering clones, timers, broadcast signals, and custom blocks.
              </p>
            </div>
          </div>

          {/* Class 2 — Pro Game Studio (3 purple dots filled at bottom) */}
          <div
            onClick={() => setSelectedLevel('PRO')}
            style={{
              padding: '28px',
              background: !isCore ? 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%)' : 'var(--bg-white)',
              border: `2px solid ${!isCore ? '#7C3AED' : 'var(--border-light)'}`,
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              gap: '20px',
              alignItems: 'flex-start',
              cursor: 'pointer',
              transition: 'all 300ms ease',
              boxShadow: !isCore ? '0 4px 20px rgba(124,58,237,0.15)' : 'none',
            }}
          >
            <VerticalLevelDots filledCount={3} color="#7C3AED" label="PRO" />

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#5B21B6' }}>
                <Clock size={18} />
                <span style={{ fontWeight: 700, fontSize: '15px' }}>6:30 PM – 7:30 PM (Every Thursday)</span>
              </div>
              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 800, color: '#5B21B6', marginBottom: '8px' }}>
                🟣 Pro Game Studio (Advanced Systems)
              </h3>
              <p style={{ fontSize: '14px', color: '#6D28D9', lineHeight: 1.6, margin: 0 }}>
                For returning builders ready for next-level software engineering. 3-module track covering finite state machines, projectile ballistics, 2D grids, procedural worlds, and save-code serialization.
              </p>
            </div>
          </div>
        </div>

        {/* Selected Level Title Banner */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h3 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '22px', fontWeight: 800, color: brandColor, margin: 0 }}>
              {isCore
                ? '🟢 Core Game Builders — Full 8-Week Curriculum Roadmap (5:30 PM – 6:30 PM)'
                : '🟣 Pro Game Studio — Full 8-Week Curriculum Roadmap (6:30 PM – 7:30 PM)'}
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
              Click either class box above to toggle between Core Game Builders and Pro Game Studio curriculum details.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => setSelectedLevel('CORE')}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                fontSize: '13px',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                background: isCore ? '#D1FAE5' : '#E5E7EB',
                color: isCore ? '#065F46' : '#4B5563',
              }}
            >
              🟢 View Core Game Builders
            </button>
            <button
              onClick={() => setSelectedLevel('PRO')}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                fontSize: '13px',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                background: !isCore ? '#EDE9FE' : '#E5E7EB',
                color: !isCore ? '#5B21B6' : '#4B5563',
              }}
            >
              🟣 View Pro Game Studio
            </button>
          </div>
        </div>

        {/* 8 Week Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '18px',
            marginBottom: '48px',
          }}
        >
          {activeWeeks.map((w) => {
            return (
              <div
                key={w.id}
                className="card animate-fade-in"
                style={{
                  padding: '24px',
                  background: 'var(--bg-white)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span
                    style={{
                      background: isCore ? '#D1FAE5' : '#EDE9FE',
                      color: isCore ? '#065F46' : '#5B21B6',
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    Week {w.weekNumber}
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={12} /> {w.shortDate}
                  </span>
                </div>

                {w.moduleName && (
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: isCore ? '#047857' : '#7E22CE',
                      marginBottom: '6px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {w.moduleName}
                  </div>
                )}

                <h4 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '17px', fontWeight: 800, color: brandColor, marginBottom: '10px' }}>
                  {w.title}
                </h4>

                <div style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--text-primary)', marginBottom: '8px' }}>
                  <strong>The Concept:</strong> {w.concept}
                </div>

                <div style={{ fontSize: '13px', lineHeight: 1.6, color: isCore ? '#047857' : '#6D28D9' }}>
                  <strong>What Your Kid Will Learn:</strong> {w.mastery}
                </div>
              </div>
            )
          })}
        </div>

        {/* Pricing banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 100%)',
            borderRadius: 'var(--radius-xl)',
            padding: '32px 40px',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <div style={{ fontSize: '13px', color: '#A78BFA', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
              Full 8-Week Winter Program Tuition
            </div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '32px', fontWeight: 900 }}>
              $155 <span style={{ fontSize: '16px', fontWeight: 400, color: 'rgba(255,255,255,0.7)' }}>flat for all 8 Thursdays</span>
            </div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', marginTop: '4px' }}>
              Choose Core Game Builders (5:30 PM) or Pro Game Studio (6:30 PM). Starts Jan 28th (no class Feb 11th).
            </div>
          </div>

          <Link href="/register" className="btn btn-primary btn-lg">
            <Zap size={17} />
            Register for Winter Program
          </Link>
        </div>
      </div>
    </section>
  )
}
