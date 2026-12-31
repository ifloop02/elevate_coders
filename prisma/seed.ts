import dotenv from 'dotenv'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient, SeasonType } from '@prisma/client'

dotenv.config({ path: '.env.local' })
dotenv.config()

const connectionString = process.env.DATABASE_URL
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Seeding Elevate Coders database...')

  // ─────────────────────────────────────────────────
  // SUMMER 2026 — 8 Weeks (Mon–Fri, $200/week) - I will make changes to the scheduling later. 
  // ─────────────────────────────────────────────────
  const summerWeeks = [
    {
      weekNumber: 1,
      startDate: new Date('2026-06-15'),
      endDate: new Date('2026-06-19'),
      curriculumLabel: 'Scratch Foundations',
      description: 'Introduction to visual block-based coding with Scratch. Build your first games and animations.',
      requiresPrerequisite: false,
      level: 'BEGINNER',
    },
    {
      weekNumber: 2,
      startDate: new Date('2026-06-22'),
      endDate: new Date('2026-06-26'),
      curriculumLabel: 'Scratch Foundations',
      description: 'Deepen Scratch skills: conditionals, loops, and sprite interactions.',
      requiresPrerequisite: false,
      level: 'BEGINNER',
    },
    {
      weekNumber: 3,
      startDate: new Date('2026-06-29'),
      endDate: new Date('2026-07-03'),
      curriculumLabel: 'Scratch Foundations',
      description: 'Collaborative Scratch projects and end-of-week showcase.',
      requiresPrerequisite: false,
      level: 'BEGINNER',
    },
    {
      weekNumber: 4,
      startDate: new Date('2026-07-06'),
      endDate: new Date('2026-07-10'),
      curriculumLabel: 'Scratch Foundations',
      description: 'Advanced Scratch: cloning, custom blocks, and project publishing.',
      requiresPrerequisite: false,
      level: 'BEGINNER',
    },
    {
      weekNumber: 5,
      startDate: new Date('2026-07-13'),
      endDate: new Date('2026-07-17'),
      curriculumLabel: 'Python Exploration',
      description: 'Introduction to Thonny Python IDE. Variables, data types, and basic I/O.',
      requiresPrerequisite: true,
      level: 'INTERMEDIATE',
    },
    {
      weekNumber: 6,
      startDate: new Date('2026-07-20'),
      endDate: new Date('2026-07-24'),
      curriculumLabel: 'Python Exploration',
      description: 'Python control flow: if/else, for loops, while loops, and functions.',
      requiresPrerequisite: true,
      level: 'INTERMEDIATE',
    },
    {
      weekNumber: 7,
      startDate: new Date('2026-07-27'),
      endDate: new Date('2026-07-31'),
      curriculumLabel: 'Python Exploration',
      description: 'Python projects: text-based games and beginner data structures.',
      requiresPrerequisite: true,
      level: 'INTERMEDIATE',
    },
    {
      weekNumber: 8,
      startDate: new Date('2026-08-03'),
      endDate: new Date('2026-08-07'),
      curriculumLabel: 'Python Exploration',
      description: 'Final Python showcase project and portfolio presentation.',
      requiresPrerequisite: true,
      level: 'INTERMEDIATE',
    },
  ]

  for (const week of summerWeeks) {
    await prisma.weekBlock.upsert({
      where: {
        id: `summer-2026-week-${week.weekNumber}`,
      },
      create: {
        id: `summer-2026-week-${week.weekNumber}`,
        season: SeasonType.SUMMER,
        year: 2026,
        pricePerUnit: 200.0,
        isActive: true,
        track: null,
        ...week,
      },
      update: week,
    })
  }

  console.log('✅ Summer 2026 weeks seeded.')

  // ─────────────────────────────────────────────────
  // WINTER 2027 — 8 Thursday Sessions starting January 28, 2027 (No class Feb 11)
  // Class 1 (Core Game Builders): 5:30 PM – 6:30 PM
  // Class 2 (Pro Game Studio):    6:30 PM – 7:30 PM (Prerequisite required)
  // ─────────────────────────────────────────────────
  const { ALL_WINTER_SESSIONS } = await import('../lib/curriculum')

  for (const s of ALL_WINTER_SESSIONS) {
    const sessionDate = new Date(s.date)
    await prisma.weekBlock.upsert({
      where: { id: s.id },
      create: {
        id: s.id,
        weekNumber: s.weekNumber,
        season: SeasonType.WINTER,
        year: 2027,
        startDate: sessionDate,
        endDate: sessionDate,
        dayOfWeek: s.dayOfWeek,
        startTime: s.startTime,
        endTime: s.endTime,
        curriculumLabel: s.title,
        description: s.project || s.concept,
        requiresPrerequisite: s.requiresPrerequisite,
        level: s.level === 'PRO' ? 'ADVANCED' : 'BEGINNER',
        pricePerUnit: s.pricePerUnit,
        isActive: true,
        track: null,
      },
      update: {
        curriculumLabel: s.title,
        description: s.project || s.concept,
        weekNumber: s.weekNumber,
        startDate: sessionDate,
        endDate: sessionDate,
        startTime: s.startTime,
        endTime: s.endTime,
        pricePerUnit: s.pricePerUnit,
        isActive: true,
      },
    })
  }

  console.log('✅ Winter 2027 Thursday sessions seeded with full weekly curriculum titles.')

  // ─────────────────────────────────────────────────
  // DISCOUNT CODES (Winter 2027 — $155 full tuition)
  // ─────────────────────────────────────────────────
  console.log('🔄 Cleaning up old discount codes...')
  // Safely decouple any registrations referencing old discounts
  await prisma.registration.updateMany({
    where: { discountCodeId: { not: null } },
    data: { discountCodeId: null },
  })
  await prisma.discountCode.deleteMany({})

  const discountCodes = [
    {
      id: 'discount-wintereasypass',
      code: 'WINTEREASYPASS',
      description: 'Winter Easy Pass — 37.5% off ($96.88 final tuition)',
      sponsorName: 'Winter Easy Pass',
      discountPercent: 37.5,
      usageLimit: 5,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-elevateallstars',
      code: 'ELEVATEALLSTARS',
      description: 'Elevate All-Stars Group Special — 25% off ($116.25 final tuition)',
      sponsorName: 'All-Stars Group',
      discountPercent: 25.0,
      usageLimit: 4,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-winterfirst2',
      code: 'WINTERFIRST2',
      description: 'Early Bird Registers — 20% off ($124.00 final tuition)',
      sponsorName: null,
      discountPercent: 20.0,
      usageLimit: 2,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-winter50',
      code: 'WINTER50',
      description: 'Winter Special 50% Off for Team Elevate ($77.50 final tuition)',
      sponsorName: 'Team Elevate',
      discountPercent: 50.0,
      usageLimit: 3,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-alumni10',
      code: 'ALUMNI10',
      description: 'Returning Alumni Family — 16% loyalty discount ($130.20 final tuition)',
      sponsorName: null,
      discountPercent: 16.0,
      usageLimit: 5,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-gscs15',
      code: 'GSCS15',
      description: 'School Discount — 15% off ($131.75 final tuition)',
      sponsorName: 'GSCS',
      discountPercent: 15.0,
      usageLimit: 5,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-elev8academy',
      code: 'ELEV8ACADEMY',
      description: 'Team Special — 70% off ($46.50 final tuition)',
      sponsorName: 'Team Special',
      discountPercent: 70.0,
      usageLimit: 2,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-winterback25',
      code: 'WINTERBACK25',
      description: 'Winter Special — 12.5% off ($135.63 final tuition)',
      sponsorName: 'Winter Special',
      discountPercent: 12.5,
      usageLimit: 5,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-winterspecial2027',
      code: 'WINTERSPECIAL2027',
      description: 'Winter 2027 Special — $10 off ($145.00 final tuition)',
      sponsorName: 'Winter 2027 Special',
      discountPercent: 6.45,
      usageLimit: null,
      usedCount: 0,
      isActive: true,
    },
    {
      id: 'discount-elevatecoders100',
      code: 'ELEVATECODERS100',
      description: 'Full Scholarship — 100% off ($0 final tuition)',
      sponsorName: 'Full Scholarship',
      discountPercent: 100.0,
      usageLimit: 1,
      usedCount: 0,
      isActive: true,
    },
  ]

  for (const code of discountCodes) {
    await prisma.discountCode.create({
      data: code,
    })
  }

  console.log(`✅ ${discountCodes.length} discount codes created (${discountCodes.map((c) => c.code).join(', ')}).`)
  console.log('🎉 Database seeding complete!')
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
