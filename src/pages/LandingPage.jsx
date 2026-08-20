import PageTransition from '../components/layout/PageTransition'
import HeroSection from '../components/landing/HeroSection'
import ProblemSection from '../components/landing/ProblemSection'
import HowItWorks from '../components/landing/HowItWorks'
import TrustSection from '../components/landing/TrustSection'
import PricingPreview from '../components/landing/PricingPreview'
import CTASection from '../components/landing/CTASection'

export default function LandingPage() {
  return (
    <PageTransition>
      <HeroSection />
      <ProblemSection />
      <HowItWorks />
      <TrustSection />
      <PricingPreview />
      <CTASection />
    </PageTransition>
  )
}
