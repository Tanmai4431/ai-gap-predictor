'use client'

import SanityImage from './SanityImage'

interface StepCardProps {
  number: number
  title: string
  description: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  image?: any
}

export function StepCard({ number, title, description, image }: StepCardProps) {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-center group">
      <div className="flex-1 space-y-4">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
          {number}
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="text-muted-foreground text-lg">{description}</p>
      </div>
      <div className="flex-1 w-full relative aspect-video rounded-xl overflow-hidden border bg-muted shadow-sm group-hover:shadow-md transition-shadow">
        {image && <SanityImage asset={image} alt={title} fill className="object-cover" />}
      </div>
    </div>
  )
}
