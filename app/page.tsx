import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import AboutUsSection from '@/components/home/AboutUsSection'
import TrackCards from '@/components/home/TrackCards'
import SchedulePreview from '@/components/home/SchedulePreview'
import HowItWorks from '@/components/home/HowItWorks'

export const metadata: Metadata = {
  title: 'Elevate Coders — Winter 2027 Coding Program',
  description:
    '8-week Thursday Winter 2027 coding program for ages 7–12 starting January 28th. Core Game Builders & Pro Game Studio. California Educational Services — 0% Sales Tax.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutUsSection />
      <TrackCards />
      <SchedulePreview />
      <HowItWorks />
    </>
  )
}
