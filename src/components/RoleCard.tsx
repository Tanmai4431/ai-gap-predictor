'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import SanityImage from './SanityImage'
import { cn } from '@/lib/utils'

interface RoleCardProps {
  title: string
  description: string
  level?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  backgroundImage?: any
  className?: string
}

export function RoleCard({ title, description, level, backgroundImage, className }: RoleCardProps) {
  return (
    <Card className={cn(
      "relative overflow-hidden group hover:shadow-xl transition-all duration-300 cursor-pointer h-full min-h-[250px] flex flex-col justify-end border-primary/10 hover:border-primary/30",
      className
    )}>
      {backgroundImage ? (
        <div className="absolute inset-0">
           <SanityImage asset={backgroundImage} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
           <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-muted/20 group-hover:bg-muted/30 transition-colors" />
      )}

      <CardHeader className="relative z-10 pb-2">
        <div className="flex justify-between items-start mb-2">
          {level && (
            <Badge variant={
              level === 'Beginner' ? 'secondary' : 
              level === 'Intermediate' ? 'default' : 
              'destructive'
            }>
              {level}
            </Badge>
          )}
        </div>
        <CardTitle className={cn("text-2xl font-bold line-clamp-1", backgroundImage ? "text-white" : "")}>{title}</CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <p className={cn("text-sm line-clamp-2", backgroundImage ? "text-white/80" : "text-muted-foreground")}>
          {description}
        </p>
      </CardContent>
    </Card>
  )
}
