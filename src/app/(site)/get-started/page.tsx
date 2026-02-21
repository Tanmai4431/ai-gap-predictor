import { getCareerCategories } from '@/lib/sanityQueries'
import { CategoryCard } from '@/components/CategoryCard'
import Link from 'next/link'

// Mock Data


export default async function GetStartedPage() {
  let categories = []
  try {
    categories = await getCareerCategories()
  } catch {
    console.error("Sanity fetch failed")
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="container py-20 min-h-[80vh] flex flex-col items-center justify-center">
        <div className="text-center max-w-2xl mx-auto space-y-4">
           <h1 className="text-4xl font-bold tracking-tight">Who are you?</h1>
           <p className="text-muted-foreground">No categories available at the moment.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-20 min-h-[80vh] flex flex-col items-center justify-center">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Who are you?</h1>
        <p className="text-xl text-muted-foreground">Select the option that best describes your current status.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {categories.map((cat: any) => (
          <Link key={cat._id} href={`/select-sector?type=${cat.categoryTitle}`}>
             <CategoryCard 
               title={cat.categoryTitle} 
               description={cat.categoryDescription} 
               image={cat.categoryImage}
               backgroundImage={cat.categoryCardBackgroundImage}
             />
          </Link>
        ))}
      </div>
    </div>
  )
}
