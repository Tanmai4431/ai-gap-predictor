'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import SanityImage from './SanityImage'

interface HeroSectionProps {
  title?: string
  subtitle?: string
  ctaText?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  backgroundImage?: any
  heroFloatingCards?: {
    title: string
    subtitle: string
    position: string
    isEnabled: boolean
  }[]
}

export function HeroSection({ 
  title, 
  subtitle, 
  ctaText, 
  backgroundImage,
  heroFloatingCards
}: HeroSectionProps) {

  const getPositionClasses = (index: number) => {
      // Hardcoded positions to match the "Xander" reference roughly
      switch (index % 3) {
          case 0: return "top-[20%] -left-4 md:-left-12"
          case 1: return "top-[45%] -right-4 md:-right-12"
          case 2: return "bottom-[15%] left-0 md:-left-8"
          default: return "bottom-0 right-0"
      }
  }

  // If no critical data is present (like title), we might still want to render the section 
  // but if the user wants "clean UI", maybe we render nothing if it's completely empty?
  // However, usually a hero section is structural. We will just render what we have.
  // The user said: "If Sanity data is missing, show clean UI (no placeholders like 'Sample title')"
  return (
    <section className="relative pt-6 pb-20 lg:pt-12 lg:pb-32 overflow-hidden bg-white">
      {/* Soft Blue Gradient Background */}
      <div className="absolute inset-0 bg-radial-at-tr from-blue-100/60 via-slate-50/50 to-white -z-10 blur-3xl opacity-80" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-200/20 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left Side: Content */}
          <div className="space-y-8 text-center lg:text-left max-w-2xl mx-auto lg:mx-0 animate-in slide-in-from-bottom-5 duration-700">
            <div className="space-y-6">
                {title && (
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                        {title}
                    </h1>
                )}
                
                {subtitle && (
                    <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                        {subtitle}
                    </p>
                )}
            </div>

            {/* CTA Button - Only render if ctaText exists */}
            {ctaText && (
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                    <Link href="/get-started">
                        <Button size="lg" className="rounded-full px-10 h-14 text-base font-semibold bg-primary hover:bg-primary/90 shadow-xl shadow-blue-500/20 transition-all hover:scale-105">
                        {ctaText}
                        </Button>
                    </Link>
                </div>
            )}
            
            {/* Removed Hardcoded Secondary Button ("Start Project") */}
            {/* Removed Hardcoded Stats Row (15+ Years etc.) */}

          </div>

          {/* Right Side: Image with Floating Tags */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none animate-in fade-in slide-in-from-right-10 duration-1000 delay-200">
             
            <div className="relative z-10">
               {backgroundImage ? (
                   <div className="relative aspect-3/4 w-full max-w-md mx-auto">
                        <SanityImage asset={backgroundImage} alt="Hero Image" fill className="object-cover object-top rounded-3xl shadow-2xl shadow-blue-900/10" priority />
                   </div>
               ) : null}
            </div>

            {/* DYNAMIC FLOATING TAGS */}
            {heroFloatingCards?.map((card, index) => {
               if (!card.isEnabled) return null;
               
               const positionClass = getPositionClasses(index);

               return (
                 <div 
                    key={index} 
                    className={`absolute ${positionClass} z-20 animate-bounce-slow`}
                    style={{ animationDelay: `${index * 1.5}s` }}
                 >
                     <div className="bg-white rounded-full py-3 px-6 shadow-xl shadow-blue-500/10 flex items-center gap-3 border border-white/50 backdrop-blur-sm">
                        {/* Icon placeholder - keeping a generic one as we don't have icon data from sanity for tags yet, unless we add it. 
                            Users instruction: "If optional fields are empty, do not show those UI elements"
                            But for tags, we iterate cards. If card exists, we show it. 
                            We'll keep the generic icon for now as it's part of the 'card' UI, 
                            or we can just show text if user insists on NO hardcoded content.
                            "Do not hardcode text inside those tags" -> We use card.title.
                        */}
                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <span className="text-sm font-bold text-slate-800 whitespace-nowrap">
                            {card.title || card.subtitle}
                        </span>
                     </div>
                 </div>
               )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
