import { useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import useStore from '../../store/useStore'
import StepIndicator from './StepIndicator'
import Step1AboutYou from './Step1AboutYou'
import Step2YourGoal from './Step2YourGoal'
import Step3CurrentLevel from './Step3CurrentLevel'
import Step4Experience from './Step4Experience'
import Step5SelfAssessment from './Step5SelfAssessment'
import Step6WritingSample from './Step6WritingSample'

export default function OnboardingWizard() {
  const navigate = useNavigate()
  const { onboarding, setOnboardingStep, completeOnboarding } = useStore()
  const { currentStep } = onboarding

  const goNext = () => {
    if (currentStep < 6) {
      setOnboardingStep(currentStep + 1)
    } else {
      completeOnboarding()
      navigate('/diagnostic')
    }
  }

  const goBack = () => {
    if (currentStep > 1) setOnboardingStep(currentStep - 1)
  }

  const stepComponent = () => {
    switch (currentStep) {
      case 1: return <Step1AboutYou key="s1" onNext={goNext} />
      case 2: return <Step2YourGoal key="s2" onNext={goNext} onBack={goBack} />
      case 3: return <Step3CurrentLevel key="s3" onNext={goNext} onBack={goBack} />
      case 4: return <Step4Experience key="s4" onNext={goNext} onBack={goBack} />
      case 5: return <Step5SelfAssessment key="s5" onNext={goNext} onBack={goBack} />
      case 6: return <Step6WritingSample key="s6" onNext={goNext} onBack={goBack} />
      default: return <Step1AboutYou key="s1" onNext={goNext} />
    }
  }

  return (
    <div>
      <StepIndicator currentStep={currentStep} totalSteps={6} />
      <AnimatePresence mode="wait">
        {stepComponent()}
      </AnimatePresence>
    </div>
  )
}
