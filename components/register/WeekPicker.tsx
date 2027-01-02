'use client'

import { useState } from 'react'
import { Lock, CheckCircle2, Clock, Lightbulb } from 'lucide-react'
import { PROGRAM_TOTAL_TUITION, PRICE_PER_SESSION, TOTAL_PROGRAM_WEEKS, formatCurrency } from '@/lib/proration'
import { WINTER_CORE_SESSIONS, WINTER_PRO_SESSIONS } from '@/lib/curriculum'

interface WeekPickerProps {
  selectedIds: string[]
  prerequisiteVerified: boolean
  onChange: (ids: string[], classLevel: 'CORE' | 'PRO') => void
}

export default function WeekPicker({ selectedIds, prerequisiteVerified, onChange }: WeekPickerProps) {
  const [activeLevel, setActiveLevel] = useState<'CORE' | 'PRO'>('CORE')

  const currentWeeks = activeLevel === 'CORE' ? WINTER_CORE_SESSIONS : WINTER_PRO_SESSIONS

  const toggle = (id: string) => {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((i) => i !== id)
      : [...selectedIds, id]
    onChange(next, activeLevel)
  }

  const selectAll = () => {
    onChange(currentWeeks.map((w) => w.id), activeLevel)
  }

  const isAllSelected = currentWeeks.every((w) => selectedIds.includes(w.id))

  return (
    <div>
      {/* Level selector tabs */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-secondary)', marginBottom: '10px' }}>
          Select Class Track &amp; Time Slot
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', maxWidth: '640px' }}>
          {/* Core Game Builders Tab — ALL GREEN */}
          <button
            type="button"
            onClick={() => {
              setActiveLevel('CORE')
              onChange(WINTER_CORE_SESSIONS.map((w) => w.id), 'CORE')
            }}
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-lg)',
              border: `2px solid ${activeLevel === 'CORE' ? '#10B981' : 'var(--border-light)'}`,
              background: activeLevel === 'CORE' ? '#F0FDF4' : 'var(--bg-white)',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
              boxShadow: activeLevel === 'CORE' ? '0 0 0 3px rgba(16,185,129,0.15)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#065F46', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>
              <Clock size={14} /> 5:30 PM – 6:30 PM (Every Thu)
            </div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '16px', fontWeight: 800, color: '#065F46' }}>
              🟢 Core Game Builders
            </div>
            <div style={{ fontSize: '12px', color: '#047857', marginTop: '2px' }}>
              Next-Step Foundations — {TOTAL_PROGRAM_WEEKS} Weeks (3 Modules)
            </div>
          </button>

          {/* Pro Game Studio Tab — ALL PURPLE */}
          <button
            type="button"
            onClick={() => {
              setActiveLevel('PRO')
              onChange(WINTER_PRO_SESSIONS.map((w) => w.id), 'PRO')
            }}
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-lg)',
              border: `2px solid ${activeLevel === 'PRO' ? '#7C3AED' : 'var(--border-light)'}`,
              background: activeLevel === 'PRO' ? '#F5F3FF' : 'var(--bg-white)',
              textAlign: 'left',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
              boxShadow: activeLevel === 'PRO' ? '0 0 0 3px rgba(124,58,237,0.15)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#5B21B6', fontSize: '12px', fontWeight: 700, marginBottom: '4px' }}>
              <Clock size={14} /> 6:30 PM – 7:30 PM (Every Thu)
            </div>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: '16px', fontWeight: 800, color: '#5B21B6' }}>
              🟣 Pro Game Studio
            </div>
            <div style={{ fontSize: '12px', color: '#6D28D9', marginTop: '2px' }}>
              Advanced Systems — {TOTAL_PROGRAM_WEEKS} Weeks (3 Modules)
            </div>
          </button>
        </div>
      </div>

      {/* Header & Quick Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
        <div>
          <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '20px', fontWeight: 700, margin: 0 }}>
            {activeLevel === 'CORE'
              ? `🟢 Core Game Builders ${TOTAL_PROGRAM_WEEKS}-Week Sessions (5:30 PM – 6:30 PM)`
              : `🟣 Pro Game Studio ${TOTAL_PROGRAM_WEEKS}-Week Sessions (6:30 PM – 7:30 PM)`}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px', margin: 0 }}>
            Full {TOTAL_PROGRAM_WEEKS}-week program tuition is <strong>{formatCurrency(PROGRAM_TOTAL_TUITION)}</strong> flat for all {TOTAL_PROGRAM_WEEKS} Thursdays starting January 28, 2027 (no class Feb 11).
          </p>
        </div>

        <button
          type="button"
          onClick={selectAll}
          className="btn btn-secondary btn-sm"
          style={{ fontSize: '12px', padding: '6px 12px' }}
        >
          <CheckCircle2 size={14} color={activeLevel === 'CORE' ? '#10B981' : '#7C3AED'} />
          {isAllSelected ? `All ${TOTAL_PROGRAM_WEEKS} Sessions Enrolled` : `Select Full ${TOTAL_PROGRAM_WEEKS}-Session Package ($155)`}
        </button>
      </div>

      {/* Partial-selection advisory banner */}
      {selectedIds.length > 0 && !isAllSelected && (
        <div
          style={{
            marginBottom: '18px',
            padding: '14px 18px',
            background: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
            border: '1.5px solid #FCD34D',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start',
          }}
        >
          <Lightbulb size={18} color="#D97706" style={{ flexShrink: 0, marginTop: '1px' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '14px', color: '#92400E', marginBottom: '4px' }}>
              We recommend enrolling in all {TOTAL_PROGRAM_WEEKS} weeks for the best results
            </div>
            <div style={{ fontSize: '13px', color: '#78350F', lineHeight: 1.6 }}>
              Each week in this program builds directly on the last — the concepts, code patterns, and
              projects are designed as a progressive sequence. Students who attend the full {TOTAL_PROGRAM_WEEKS}-week track
              leave with a <strong>complete, portfolio-ready game project</strong> and a strong foundation
              for continued learning. Partial attendance may result in gaps that make later sessions
              harder to follow.
            </div>
            <button
              type="button"
              onClick={selectAll}
              style={{
                marginTop: '10px',
                padding: '6px 14px',
                background: '#D97706',
                color: '#fff',
                border: 'none',
                borderRadius: 'var(--radius-full)',
                fontSize: '12px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <CheckCircle2 size={13} />
              Add all {TOTAL_PROGRAM_WEEKS} weeks — $155 flat
            </button>
          </div>
        </div>
      )}

      {/* Week Cards Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
        {currentWeeks.map((week) => {
          const isSelected = selectedIds.includes(week.id)
          const isPro = activeLevel === 'PRO'

          return (
            <div
              key={week.id}
              onClick={() => toggle(week.id)}
              style={{
                border: `2px solid ${isSelected ? (isPro ? '#7C3AED' : '#10B981') : 'var(--border-light)'}`,
                background: isSelected ? (isPro ? '#F5F3FF' : '#F0FDF4') : 'var(--bg-white)',
                borderRadius: 'var(--radius-md)',
                padding: '18px 20px',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    background: isPro ? '#EDE9FE' : '#D1FAE5',
                    color: isPro ? '#5B21B6' : '#065F46',
                    fontSize: '11px', fontWeight: 800, padding: '3px 10px',
                    borderRadius: 'var(--radius-full)', letterSpacing: '0.04em'
                  }}>
                    Week {week.weekNumber} — {week.shortDate}
                  </span>

                  {week.moduleName && (
                    <span style={{
                      background: isPro ? '#F3E8FF' : '#ECFDF5',
                      color: isPro ? '#7E22CE' : '#047857',
                      fontSize: '11px', fontWeight: 700, padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                    }}>
                      {week.moduleName}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {week.requiresPrerequisite && !prerequisiteVerified && (
                    <Lock size={13} color="var(--text-muted)" />
                  )}
                  <span style={{ fontSize: '12px', fontWeight: 700, color: isPro ? '#5B21B6' : '#065F46' }}>
                    {isSelected ? '✓ Enrolled' : `${formatCurrency(PRICE_PER_SESSION)}/session`}
                  </span>
                </div>
              </div>

              <h4 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '16px', fontWeight: 700, color: isPro ? '#5B21B6' : '#065F46', marginBottom: '6px' }}>
                {week.title}
              </h4>

              {week.concept && (
                <div style={{ fontSize: '13px', color: 'var(--text-primary)', marginBottom: '4px', lineHeight: 1.5 }}>
                  <strong>The Concept:</strong> {week.concept}
                </div>
              )}

              {week.mastery && (
                <div style={{ fontSize: '13px', color: isPro ? '#6D28D9' : '#047857', lineHeight: 1.5 }}>
                  <strong>What Your Kid Will Learn:</strong> {week.mastery}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Running total footer */}
      {selectedIds.length > 0 && (
        <div style={{
          padding: '16px 20px',
          background: activeLevel === 'CORE' ? '#F0FDF4' : '#F5F3FF',
          borderRadius: 'var(--radius-md)',
          border: `1.5px solid ${activeLevel === 'CORE' ? '#A7F3D0' : '#DDD6FE'}`,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
        }}>
          <div>
            <span style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: 600 }}>
              {activeLevel === 'CORE' ? '🟢 Core Game Builders' : '🟣 Pro Game Studio'} — {selectedIds.length} of {TOTAL_PROGRAM_WEEKS} sessions selected
            </span>
            {!isAllSelected && (
              <div style={{ fontSize: '12px', color: activeLevel === 'CORE' ? '#047857' : '#6D28D9', marginTop: '2px' }}>
                💡 {TOTAL_PROGRAM_WEEKS - selectedIds.length} session{TOTAL_PROGRAM_WEEKS - selectedIds.length !== 1 ? 's' : ''} remaining — full {TOTAL_PROGRAM_WEEKS}-week track recommended
              </div>
            )}
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '20px', color: activeLevel === 'CORE' ? '#065F46' : '#5B21B6' }}>
              {isAllSelected
                ? `${formatCurrency(PROGRAM_TOTAL_TUITION)}`
                : formatCurrency(selectedIds.length * PRICE_PER_SESSION)}
            </span>
            <div style={{ fontSize: '11px', fontWeight: 400, color: 'var(--text-muted)', marginTop: '2px' }}>
              {isAllSelected ? 'full program — best value' : `${selectedIds.length} × ${formatCurrency(PRICE_PER_SESSION)}/session — prorated`}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
