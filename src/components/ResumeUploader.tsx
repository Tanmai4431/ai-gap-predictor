'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { UploadCloud, FileText, Loader2, X } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface ResumeUploaderProps {
  roleId: string
  roleTitle: string
}

export function ResumeUploader({ roleId, roleTitle }: ResumeUploaderProps) {
  const [file, setFile] = useState<File | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const router = useRouter()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0]
      if (selectedFile.size > 5 * 1024 * 1024) {
        toast.error("File size must be less than 5MB")
        return
      }
      if (!['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'].includes(selectedFile.type)) {
        toast.error("Only PDF and Word documents are allowed")
        return
      }
      setFile(selectedFile)
    }
  }

  const handleUpload = async () => {
    if (!file) return

    setIsUploading(true)
    const formData = new FormData()
    formData.append('resume', file)
    formData.append('roleId', roleId)
    formData.append('roleTitle', roleTitle)

    try {
      const response = await fetch('/api/analyze-resume', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const data = await response.json()
      toast.success("Resume analyzed successfully!")
      
      // Store results in localStorage or pass via query/state
      localStorage.setItem('analysisResults', JSON.stringify(data))
      
      router.push('/results')
    } catch (error) {
      toast.error("Failed to analyze resume. Please try again.")
      console.error(error)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <Card className="w-full max-w-xl mx-auto border-dashed border-2">
      <CardContent className="flex flex-col items-center justify-center py-12 space-y-4">
        {!file ? (
          <>
            <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center">
              <UploadCloud className="h-8 w-8 text-muted-foreground" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-lg font-semibold">Upload your Resume</h3>
              <p className="text-sm text-muted-foreground">PDF, DOCX or DOC (Max 5MB)</p>
            </div>
            <div className="relative">
              <Button>Select File</Button>
              <Input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
              />
            </div>
          </>
        ) : (
          <div className="w-full space-y-6">
            <div className="flex items-center gap-4 p-4 border rounded-lg bg-muted/20">
              <div className="h-10 w-10 bg-primary/10 rounded flex items-center justify-center text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{file.name}</p>
                <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setFile(null)} disabled={isUploading}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            <Button className="w-full" onClick={handleUpload} disabled={isUploading}>
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing Resume...
                </>
              ) : (
                "Analyze Resume"
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
