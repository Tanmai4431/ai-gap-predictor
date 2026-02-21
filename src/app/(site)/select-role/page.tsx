import { getRoles } from '@/lib/sanityQueries'
import { RoleCard } from '@/components/RoleCard'
import Link from 'next/link'

// Mock Data



export default async function SelectRolePage({
  searchParams,
}: {
  searchParams: Promise<{ type: string; sector: string; sectorId: string }>
}) {
  const { type, sector } = await searchParams
  let roles = []
  
  // Map friendly sector name to query value (IT / NON_IT)
  // Or assuming the sector passed in URL is the title, we need to map it.
  // Ideally, the previous page should pass the correct code, but if it passes "IT Sector", we map it.
  let sectorQueryValue = 'IT'; // Default
  if (sector?.toLowerCase().includes('non-it')) {
    sectorQueryValue = 'NON_IT';
  } else if (sector?.toLowerCase().includes('it')) {
    sectorQueryValue = 'IT';
  }

  try {
     roles = await getRoles(sectorQueryValue)
  } catch {
    console.error("Sanity fetch failed")
  }

  if (!roles || roles.length === 0) {
     return (
       <div className="container py-20 min-h-[80vh] flex flex-col items-center justify-center">
         <div className="text-center max-w-2xl mx-auto space-y-4">
           <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
             {type} &gt; {sector}
           </div>
           <h1 className="text-4xl font-bold tracking-tight">Select a Role</h1>
            <p className="text-muted-foreground">No roles available for this sector.</p>
         </div>
       </div>
     )
  }

  return (
    <div className="container py-20 min-h-[80vh]">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            {type} &gt; {sector}
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Select a Role</h1>
          <p className="text-xl text-muted-foreground">Choose the role you want to pursue or analyze.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {roles.map((role: any) => (
            <Link 
              key={role._id} 
              href={`/upload-resume?type=${type}&sector=${sector}&role=${role.roleTitle}&roleId=${role._id}`}
            >
               <RoleCard 
                 title={role.roleTitle} 
                 description={role.roleDescription} 
                 level={role.roleLevel}
                 backgroundImage={role.roleCardBackgroundImage}
                 thumbnail={role.roleThumbnailImage}
               />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
