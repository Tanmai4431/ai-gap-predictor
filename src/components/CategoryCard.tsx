'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import SanityImage from './SanityImage'
import { cn } from '@/lib/utils'

interface CategoryCardProps {
  title: string
  description: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  backgroundImage?: any
  className?: string
}

export function CategoryCard({ title, description, image, backgroundImage, className }: CategoryCardProps) {
  return (
    <Card className={cn(
      "relative overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer h-full min-h-[300px] flex flex-col justify-end border-primary/10 hover:border-primary/30",
      className
    )}>
      {backgroundImage && (
        <div className="absolute inset-0">
           <SanityImage asset={backgroundImage} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
           <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-transparent" />
        </div>
      )}
      
      {!backgroundImage && (
        <div className="absolute inset-0 bg-muted/20 group-hover:bg-muted/30 transition-colors" />
      )}

      <CardHeader className="relative z-10">
        {image && (
          <div className="mb-4 h-12 w-12 relative rounded-lg overflow-hidden">
             <SanityImage asset={image} alt={title} fill className="object-cover" />
          </div>
        )}
        <CardTitle className="text-3xl font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <p className="text-muted-foreground text-lg">{description}</p>
      </CardContent>
    </Card>
  )
}
