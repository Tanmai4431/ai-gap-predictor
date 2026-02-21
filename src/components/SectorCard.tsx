'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import SanityImage from './SanityImage'
import { cn } from '@/lib/utils'

interface SectorCardProps {
  title: string
  description: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  backgroundImage?: any
  className?: string
}

export function SectorCard({ title, description, image, backgroundImage, className }: SectorCardProps) {
  return (
    <Card className={cn(
      "relative overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer h-full min-h-[250px] flex flex-col justify-center items-center text-center border-primary/10 hover:border-primary/30",
      className
    )}>
      {backgroundImage && (
        <div className="absolute inset-0">
           <SanityImage asset={backgroundImage} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
           <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
        </div>
      )}
      
      {!backgroundImage && (
        <div className="absolute inset-0 bg-muted/20 group-hover:bg-muted/30 transition-colors" />
      )}

      <CardHeader className="relative z-10 w-full flex flex-col items-center">
        {image && (
          <div className="mb-4 h-16 w-16 relative">
            <SanityImage asset={image} alt={title} fill className="object-contain" />
          </div>
        )}
        <CardTitle className={cn("text-3xl font-bold", backgroundImage ? "text-white" : "")}>{title}</CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <p className={cn("text-lg", backgroundImage ? "text-white/80" : "text-muted-foreground")}>{description}</p>
      </CardContent>
    </Card>
  )
}
