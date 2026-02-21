'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import SanityImage from './SanityImage'
import { cn } from '@/lib/utils'

interface RoleCardProps {
  title: string
  description: string
  level?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  backgroundImage?: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  thumbnail?: any
  className?: string
}

export function RoleCard({ title, description, level, backgroundImage, thumbnail, className }: RoleCardProps) {
  return (
    <Card className={cn(
      "relative overflow-hidden group hover:shadow-lg transition-all duration-300 h-full flex flex-col border-primary/10 hover:border-primary/50",
      className
    )}>
      {backgroundImage && (
        <div className="absolute inset-0 h-32 opacity-20 group-hover:opacity-30 transition-opacity">
           <SanityImage asset={backgroundImage} alt={title} fill className="object-cover" />
        </div>
      )}

      <CardHeader className="relative pt-6">
        <div className="flex justify-between items-start mb-4">
          <div className="h-12 w-12 rounded-lg bg-primary/10 overflow-hidden relative">
             {thumbnail ? (
               <SanityImage asset={thumbnail} alt={title} fill className="object-cover" />
             ) : (
                <div className="w-full h-full flex items-center justify-center font-bold text-primary">
                  {title.charAt(0)}
                </div>
             )}
          </div>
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
        <CardTitle className="line-clamp-1">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <CardDescription className="line-clamp-3">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  )
}
