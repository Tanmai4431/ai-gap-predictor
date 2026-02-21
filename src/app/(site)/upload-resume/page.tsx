import { getRoleById } from '@/lib/sanityQueries'
import { ResumeUploader } from '@/components/ResumeUploader'
import { RoleCard } from '@/components/RoleCard'

export default async function UploadResumePage({
  searchParams,
}: {
  searchParams: Promise<{ roleId: string; roleTitle: string }>
}) {
  const { roleId, roleTitle } = await searchParams
  let roleData = null
  
  if (roleId) {
    try {
      roleData = await getRoleById(roleId)
    } catch(e) { console.log(e) }
  }

  return (
    <div className="container py-20 min-h-[80vh] flex flex-col items-center">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">One Last Step!</h1>
        <p className="text-xl text-muted-foreground">Upload your resume to generate your personalized career summary for <strong>{roleTitle}</strong>.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 w-full max-w-5xl items-start">
        <div className="space-y-6">
           <h3 className="text-2xl font-bold">Selected Role</h3>
           {roleData ? (
             <RoleCard 
                title={roleData.roleTitle} 
                description={roleData.roleDescription}
                level={roleData.roleLevel}
                backgroundImage={roleData.roleCardBackgroundImage}
                thumbnail={roleData.roleThumbnailImage}
                className="hover:shadow-md border-primary"
             />
           ) : (
              <div className="p-6 border rounded-xl bg-muted/20">
                <h4 className="font-bold text-lg">{roleTitle}</h4>
                <p className="text-muted-foreground">Role details loading or not found...</p>
              </div>
           )}
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-bold">Upload Resume</h3>
          <ResumeUploader roleId={roleId} roleTitle={roleTitle} />
        </div>
      </div>
    </div>
  )
}
