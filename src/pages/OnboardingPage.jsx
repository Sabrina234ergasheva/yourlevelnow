import PageTransition from '../components/layout/PageTransition'
import OnboardingWizard from '../components/onboarding/OnboardingWizard'

export default function OnboardingPage() {
  return (
    <PageTransition>
      <div className="min-h-screen flex items-start justify-center pt-24 pb-16 px-4">
        <div className="w-full max-w-2xl">
          <OnboardingWizard />
        </div>
      </div>
    </PageTransition>
  )
}
