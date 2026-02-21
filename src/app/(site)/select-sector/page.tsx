import { getSectors } from '@/lib/sanityQueries'
import { SectorCard } from '@/components/SectorCard'
import Link from 'next/link'

// Mock Data



export default async function SelectSectorPage({
  searchParams,
}: {
  searchParams: Promise<{ type: string }>
}) {
  const { type } = await searchParams
  let sectors = []
  try {
    sectors = await getSectors()
  } catch {
    console.error("Sanity fetch failed")
  }

  if (!sectors || sectors.length === 0) {
    return (
      <div className="container py-20 min-h-[80vh] flex flex-col items-center justify-center">
        <div className="text-center max-w-2xl mx-auto space-y-4">
           <h1 className="text-4xl font-bold tracking-tight">Select Your Sector</h1>
           <p className="text-muted-foreground">No sectors available at the moment.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-20 min-h-[80vh] flex flex-col items-center justify-center">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Select Your Sector</h1>
        <p className="text-xl text-muted-foreground">Which industry are you interested in?</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {sectors.map((sector: any) => (
          <Link key={sector._id} href={`/select-role?type=${type}&sector=${sector.sectorTitle}&sectorId=${sector._id}`}>
             <SectorCard 
               title={sector.sectorTitle} 
               description={sector.sectorDescription} 
               image={sector.sectorImage}
               backgroundImage={sector.sectorCardBackgroundImage}
             />
          </Link>
        ))}
      </div>
    </div>
  )
}
