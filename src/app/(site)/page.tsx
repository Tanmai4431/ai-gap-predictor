import { getLandingPageData } from '@/lib/sanityQueries'
import { FeatureCard } from '@/components/FeatureCard'
import { StepCard } from '@/components/StepCard'
import { HeroSection } from '@/components/HeroSection'




export default async function Home() {
  let data;
  try {
    data = await getLandingPageData();
  } catch (e) {
    console.error("Sanity fetch failed", e)
  }

  const siteSettings = data?.siteSettings || {}
  const features = data?.features || []
  const steps = data?.howItWorksSteps || []

  // Fallback to defaults only for site settings if needed, but not content
  const heroSection = siteSettings.heroSection || {}

  return (
    <div className="flex flex-col min-h-screen">


      {/* Hero Section */}
      <HeroSection 
        title={heroSection.heroTitle}
        subtitle={heroSection.heroSubtitle}
        ctaText={heroSection.heroCTAButtonText}
        backgroundImage={heroSection.heroBackgroundImage}
        heroFloatingCards={heroSection.heroFloatingCards}
      />

      {/* Features Section - Render only if features exist */}
      {features.length > 0 && (
        <section id="features" className="py-24 bg-slate-50">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Why Choose CareerPath AI?</h2>
              <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
                We use advanced algorithms to bridge the gap between your current skills and your dream job.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {features.map((feature: any) => (
                <FeatureCard 
                  key={feature._id}
                  title={feature.featureTitle}
                  description={feature.featureDescription}
                  icon={feature.featureIcon}
                  backgroundImage={feature.featureCardBackgroundImage}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How It Works Section - Render only if steps exist */}
      {steps.length > 0 && (
        <section id="how-it-works" className="py-20 bg-muted/30">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
              <p className="text-muted-foreground text-lg">
                From analysis to action in three simple steps.
              </p>
            </div>
            <div className="space-y-12 max-w-4xl mx-auto">
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {steps.map((step: any, idx: number) => (
                <StepCard
                  key={step._id}
                  number={idx + 1}
                  title={step.stepTitle}
                  description={step.stepDescription}
                  image={step.stepImage}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
