'use client'

import Image from 'next/image'
import { client } from '@/lib/sanityClient'
import imageUrlBuilder from '@sanity/image-url'

const builder = imageUrlBuilder(client)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function urlFor(source: any) {
  try {
    return builder.image(source)
  } catch (e) {
    console.error("Error building image url", e)
    return null
  }
}

interface SanityImageProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  asset: any
  alt: string
  className?: string
  fill?: boolean
  width?: number
  height?: number
  priority?: boolean
}

export default function SanityImage({ asset, alt, className, fill, width, height, priority }: SanityImageProps) {
  if (!asset) return null

  const imageBuilder = urlFor(asset)
  const src = imageBuilder ? imageBuilder.url() : null

  if (!src) return null

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={className}
        priority={priority}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      className={className}
      priority={priority}
      style={{ width: '100%', height: 'auto' }} // Responsive default
    />
  )
}
