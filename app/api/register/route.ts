import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { RegistrationSubmitSchema } from '@/lib/validation'
import { calculatePricing, PRICE_PER_SESSION, VACATION_CREDIT_PER_SESSION } from '@/lib/proration'
import { buildInvoicePayload } from '@/lib/invoice'
import { sendRegistrationAlert } from '@/lib/email'
import { getSessionById } from '@/lib/curriculum'
import { checkRateLimit, getClientIP } from '@/lib/ratelimit'
import type { WeekBlock } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    // ─── 0. Rate limiting ─────────────────────────────────────────
    // 3 registrations per IP per 10 minutes — blocks spam without
    // affecting any legitimate family (who would register at most once).
    const ip = getClientIP(request)
    const rl = checkRateLimit(`register:${ip}`, 3, 10 * 60 * 1000)
    if (!rl.success) {
      return NextResponse.json(
        { error: 'Too many registration attempts. Please wait a few minutes and try again.' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // ─── 1. Zod validation ───────────────────────────────────────
    const parsed = RegistrationSubmitSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      )
    }

    const { parent, student, weekSelection, paymentMethod, discountCode, policyAgreed } = parsed.data

    // ─── 2. Resolve and ensure week blocks ─────────────────────────
    const weekBlocks: WeekBlock[] = []
    for (const id of weekSelection.weekBlockIds) {
      const session = getSessionById(id)
      const isPro = id.includes('pro') || id.includes('lvl2') || id.includes('advanced')
      const weekNum = session?.weekNumber ?? (parseInt(id.split('-').pop() || '1') || 1)
      const title = session?.title ?? (isPro ? `Pro Game Studio Session ${weekNum}` : `Core Game Builders Session ${weekNum}`)
      const date = session ? new Date(session.date) : new Date('2027-01-28')

      const block = await prisma.weekBlock.upsert({
        where: { id },
        create: {
          id,
          weekNumber: weekNum,
          season: 'WINTER',
          year: 2027,
          startDate: date,
          endDate: date,
          dayOfWeek: 'Thursday',
          startTime: session?.startTime ?? (isPro ? '18:30' : '17:30'),
          endTime: session?.endTime ?? (isPro ? '19:30' : '18:30'),
          curriculumLabel: title,
          description: session?.project ?? session?.concept ?? '',
          requiresPrerequisite: isPro,
          level: isPro ? 'ADVANCED' : 'BEGINNER',
          pricePerUnit: session?.pricePerUnit ?? PRICE_PER_SESSION,
          isActive: true,
          track: null,
        },
        update: {
          curriculumLabel: title,
          weekNumber: weekNum,
          description: session?.project ?? session?.concept ?? '',
        },
      })
      weekBlocks.push(block)
    }

    // ─── 3. Prerequisite check ────────────────────────────────────
    const requiresPrereq = weekBlocks.some((w) => w.requiresPrerequisite)
    if (requiresPrereq && !student.completedBeginnerCourse && !student.hasVerifiedOutsideExp) {
      return NextResponse.json(
        {
          error: 'Prerequisite required. Pro Game Studio requires completion of a prior Elevate Coders cohort or verified outside coding experience.',
        },
        { status: 403 }
      )
    }

    // ─── 4. Resolve discount code ─────────────────────────────────
    let discountPercent = 0
    let discountCodeRecord = null

    // Fallback: If no discountCode provided, but parent.referralCode matches an active discount code, convert it
    let effectiveDiscountCode = discountCode
    if (!effectiveDiscountCode && parent.referralCode) {
      const match = await prisma.discountCode.findFirst({
        where: {
          code: parent.referralCode.trim().toUpperCase(),
          isActive: true,
        },
      })
      if (match) {
        effectiveDiscountCode = match.code
        parent.referralCode = '' // Clear referral code since it was a discount code
      }
    }

    if (effectiveDiscountCode) {
      if (parent.referralCode && parent.referralCode.trim().length > 0) {
        return NextResponse.json(
          { error: 'Referral codes and discount codes cannot be combined. Please choose either the referral code or the discount code.' },
          { status: 400 }
        )
      }

      discountCodeRecord = await prisma.discountCode.findFirst({
        where: {
          code: effectiveDiscountCode.toUpperCase(),
          isActive: true,
        },
      })

      if (discountCodeRecord) {
        if (discountCodeRecord.expiresAt && discountCodeRecord.expiresAt < new Date()) {
          return NextResponse.json({ error: 'This discount code has expired.' }, { status: 400 })
        }
        if (discountCodeRecord.usageLimit !== null && discountCodeRecord.usedCount >= discountCodeRecord.usageLimit) {
          return NextResponse.json({ error: 'This discount code has reached its usage limit.' }, { status: 400 })
        }
        discountPercent = discountCodeRecord.discountPercent
      } else {
        return NextResponse.json({ error: 'Invalid discount code.' }, { status: 400 })
      }
    }

    // ─── 5. Calculate pricing (with automated referral credit check) ─
    const pendingReferralCredits = await prisma.referralLedger.findMany({
      where: {
        referrer: { email: parent.email.toLowerCase().trim() },
        status: 'PENDING',
      },
    })
    const totalPendingCredit = pendingReferralCredits.reduce((acc, c) => acc + c.creditAmount, 0)

    const vacationDayCount = weekSelection.vacationDates?.length ?? 0
    const pricing = calculatePricing(weekBlocks.length, vacationDayCount, discountPercent, totalPendingCredit)

    // ─── 6. Upsert parent ─────────────────────────────────────────
    let referredById: string | null = null
    let referrerRecord: { id: string; legalName: string; email: string } | null = null
    if (parent.referralCode) {
      const referrer = await prisma.parent.findFirst({
        where: { referralCode: parent.referralCode },
        select: { id: true, legalName: true, email: true },
      })
      if (referrer) {
        referredById = referrer.id
        referrerRecord = referrer
      }
    }

    const parentRecord = await prisma.parent.upsert({
      where: { email: parent.email },
      create: {
        legalName: parent.legalName,
        email: parent.email,
        phone: parent.phone,
        marketingOptIn: parent.marketingOptIn,
        photoMediaOptIn: parent.photoMediaOptIn,
        referredByCode: parent.referralCode || null,
        referredById,
        hasUsedReferralLink: !!parent.referralCode,
      },
      update: {
        legalName: parent.legalName,
        phone: parent.phone,
        marketingOptIn: parent.marketingOptIn,
        photoMediaOptIn: parent.photoMediaOptIn,
      },
    })

    // ─── 7. Create student ────────────────────────────────────────
    const dob = new Date(student.dateOfBirth)
    const age = new Date().getFullYear() - dob.getFullYear()

    const studentRecord = await prisma.student.create({
      data: {
        firstName: student.firstName,
        lastName: student.lastName,
        dateOfBirth: dob,
        age,
        allergies: student.allergies || null,
        medicalNotes: student.medicalNotes || null,
        track: student.track as 'COED' | 'ALL_GIRLS',
        completedBeginnerCourse: student.completedBeginnerCourse,
        beginnerCourseYear: student.beginnerCourseYear || null,
        hasVerifiedOutsideExp: student.hasVerifiedOutsideExp,
        outsideExpDescription: student.outsideExpDescription || null,
        parentId: parentRecord.id,
      },
    })

    // ─── 8. Create registration ───────────────────────────────────
    const registration = await prisma.registration.create({
      data: {
        parentId: parentRecord.id,
        studentId: studentRecord.id,
        track: student.track as 'COED' | 'ALL_GIRLS',
        status: vacationDayCount > 0 ? 'TRAVELING_PACKET_NEEDED' : 'CONFIRMED',
        paymentMethod: paymentMethod as 'ACH_ONLY' | 'ACH_AND_CREDIT_CARD',
        baseTotal: pricing.baseTotal,
        proratedTotal: pricing.proratedTotal,
        discountAmount: pricing.discountAmount,
        finalTotal: pricing.finalTotal,
        discountCodeId: discountCodeRecord?.id || null,
        policyAgreedAt: policyAgreed ? new Date() : null,
        selectedWeeks: {
          create: weekBlocks.map((week) => {
            // Calculate per-week adjusted price accounting for vacation days in this week
            const vacDaysThisWeek = (weekSelection.vacationDates ?? []).filter(
              (v) => v.weekNumber === week.weekNumber
            ).length
            const adjustedPrice = week.pricePerUnit - vacDaysThisWeek * VACATION_CREDIT_PER_SESSION
            return {
              weekBlockId: week.id,
              adjustedPrice: Math.max(0, Number(adjustedPrice.toFixed(2))),
            }
          }),
        },
        vacationDays: vacationDayCount > 0
          ? {
              create: (weekSelection.vacationDates ?? []).map((v) => ({
                missedDate: new Date(v.date),
                weekNumber: v.weekNumber,
                proratedCredit: Number(VACATION_CREDIT_PER_SESSION.toFixed(2)),
                reason: v.reason || null,
              })),
            }
          : undefined,
      },
      include: {
        parent: true,
        student: true,
        selectedWeeks: { include: { weekBlock: true } },
      },
    })

    // ─── 9. Increment discount code usage ─────────────────────────
    if (discountCodeRecord) {
      await prisma.discountCode.update({
        where: { id: discountCodeRecord.id },
        data: { usedCount: { increment: 1 } },
      })
    }

    // ─── 10. Referral ledger ──────────────────────────────────────
    if (referredById) {
      await prisma.referralLedger.create({
        data: {
          referrerId: referredById,
          referredId: parentRecord.id,
          creditAmount: 25,
          status: 'PENDING',
          notes: `Future program / sibling credit ($25.00) earned for referring ${studentRecord.firstName} ${studentRecord.lastName}`,
        },
      })
    }

    // ─── 10b. Settle redeemed referral credits ────────────────────
    if (pricing.referralCreditApplied > 0 && pendingReferralCredits.length > 0) {
      let remainingToDeduct = pricing.referralCreditApplied
      for (const credit of pendingReferralCredits) {
        if (remainingToDeduct <= 0) break
        const amountUsed = Math.min(remainingToDeduct, credit.creditAmount)
        remainingToDeduct -= amountUsed

        await prisma.referralLedger.update({
          where: { id: credit.id },
          data: {
            status: 'APPLIED',
            appliedAt: new Date(),
            notes: `${credit.notes ? credit.notes + ' | ' : ''}Auto-redeemed $${amountUsed.toFixed(2)} toward registration for ${studentRecord.firstName} ${studentRecord.lastName}`,
          },
        })
      }
    }

    // ─── 11. Build & store invoice payload ────────────────────────
    const payload = buildInvoicePayload(registration, discountPercent)

    await prisma.invoicePayload.create({
      data: {
        registrationId: registration.id,
        externalId: payload.invoice.externalId,
        payload: payload as object,
        deliveryStatus: 'PENDING',
      },
    })

    // ─── 12. (Optional) Dispatch to Melio webhook ─────────────────
    const melioUrl = process.env.MELIO_WEBHOOK_URL
    if (melioUrl) {
      try {
        await fetch(melioUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
        await prisma.invoicePayload.update({
          where: { registrationId: registration.id },
          data: { deliveryStatus: 'SENT', sentAt: new Date() },
        })
      } catch (err) {
        console.error('Melio webhook failed:', err)
        await prisma.invoicePayload.update({
          where: { registrationId: registration.id },
          data: { deliveryStatus: 'FAILED', errorMessage: String(err) },
        })
      }
    }

    // ─── 13. Dispatch business email alert ────────────────────────
    sendRegistrationAlert({
      registrationId: registration.id,
      studentName: `${studentRecord.firstName} ${studentRecord.lastName}`,
      studentAge: studentRecord.age,
      track: registration.track,
      parentName: parentRecord.legalName,
      parentEmail: parentRecord.email,
      parentPhone: parentRecord.phone,
      selectedWeekNumbers: weekBlocks.map((w) => w.weekNumber),
      finalTotal: pricing.finalTotal,
      paymentMethod: registration.paymentMethod,
      vacationDaysCount: vacationDayCount,
      discountCode: discountCodeRecord?.code,
      referralCode: parent.referralCode || undefined,
      referrerName: referrerRecord?.legalName,
      referralCreditDeducted: pricing.referralCreditApplied > 0 ? pricing.referralCreditApplied : undefined,
    }).catch((err) => console.error('Failed to send business alert email:', err))

    return NextResponse.json({
      success: true,
      registrationId: registration.id,
      confirmationUrl: `${process.env.NEXT_PUBLIC_APP_URL}/register/confirmation?id=${registration.id}`,
    })
  } catch (error) {
    const isDev = process.env.NODE_ENV === 'development'
    console.error('Registration error:', error)
    return NextResponse.json(
      {
        error: isDev
          ? `Registration failed: ${error instanceof Error ? error.message : String(error)}`
          : 'An unexpected error occurred. Please try again or contact support.',
      },
      { status: 500 }
    )
  }
}
