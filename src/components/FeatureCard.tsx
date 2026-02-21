'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import SanityImage from './SanityImage'

interface FeatureCardProps {
  title: string
  description: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  backgroundImage?: any
}

export function FeatureCard({ title, description, icon, backgroundImage }: FeatureCardProps) {
  return (
    <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300 border-slate-100 bg-white h-full flex flex-col">
      <div className="absolute inset-0 bg-linear-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {backgroundImage && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
           <SanityImage asset={backgroundImage} alt={title} fill className="object-cover" />
        </div>
      )}

      <CardHeader className="pt-8 px-8 pb-4 relative z-10">
        <div className="h-14 w-14 rounded-xl bg-blue-50 flex items-center justify-center mb-6 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
          {icon ? <SanityImage asset={icon} alt="" width={28} height={28} /> : <div className="h-8 w-8 bg-current rounded max-w-8 max-h-8" />}
        </div>
        <CardTitle className="text-xl font-bold text-slate-900 mb-2">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-8 pb-8 flex-1 relative z-10">
        <p className="text-slate-600 leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  )
}
