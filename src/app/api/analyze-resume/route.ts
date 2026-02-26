import { NextResponse } from 'next/server'
import { getAnalysisDataByRole } from '@/lib/sanityQueries'
// @ts-expect-error: Bypassing pdf-parse root index.js to prevent fs.readFile crash during Next.js build
import pdfParse from 'pdf-parse/lib/pdf-parse.js'
import mammoth from 'mammoth'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('resume') as File
    const roleId = formData.get('roleId') as string

    if (!file || !roleId) {
      return NextResponse.json({ error: 'Missing file or role selection' }, { status: 400 })
    }

    // 1. Fetch Dynamic Data from Sanity
    const { role, roadmap, resources } = await getAnalysisDataByRole(roleId)

    if (!role) {
      return NextResponse.json({ error: 'Role data not found in Sanity' }, { status: 404 })
    }

    // 2. Process File & Extract Text
    let resumeText = ''
    try {
      const arrayBuffer = await file.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)

      if (file.type === 'application/pdf') {
        const pdfData = await pdfParse(buffer)
        resumeText = pdfData.text
      } else if (
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
        file.type === 'application/msword' ||
        file.name.endsWith('.docx')
      ) {
        const result = await mammoth.extractRawText({ buffer })
        resumeText = result.value
      } else {
        // Fallback for text files
        resumeText = await file.text()
      }
    } catch (e) {
      console.error('Error extracting text from file:', e)
      resumeText = await file.text() // Fallback
    }

    resumeText = resumeText.toLowerCase().replace(/\s+/g, ' ').trim()
    
    // 3. Dynamic Analysis using exact word boundaries
    const requiredSkills = role.requiredSkills || []
    
    const escapeRegExp = (string: string) => {
      return string.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    }

    const checkSkillInText = (skill: string, text: string) => {
      const normalizedSkill = skill.trim().toLowerCase()
      if (!normalizedSkill) return false

      const escapedSkill = escapeRegExp(normalizedSkill)
      // Use explicit non-alphanumeric boundaries to reliably capture characters like C++ and .NET
      const regex = new RegExp(`(?:^|[^a-z0-9])${escapedSkill}(?:[^a-z0-9]|$)`, 'i')
      return regex.test(text)
    }
    
    // Only detect skills that are actually inside both the required list AND the resume
    const extractedSkills = requiredSkills.filter((skill: string) => 
      checkSkillInText(skill, resumeText)
    )
    
    // Only show as missing those required skills that are NOT in the resume
    const missingSkills = requiredSkills.filter((skill: string) => 
      !checkSkillInText(skill, resumeText)
    )

    const readinessScore = requiredSkills.length > 0 
      ? Math.round((extractedSkills.length / requiredSkills.length) * 100) 
      : 0;

    // 4. Transform Sanity data to UI format
    interface RoadmapStep {
      stepTitle: string
      stepDescription: string
    }

    const transformedRoadmapSteps = (roadmap?.roadmapSteps || []).map((step: RoadmapStep) => ({
      title: step.stepTitle,
      description: step.stepDescription,
      status: "pending"
    }))

    // If no roadmap steps in Sanity, provide a fallback or informational message
    const finalRoadmapSteps = transformedRoadmapSteps.length > 0 ? transformedRoadmapSteps : [
      {
        title: "Foundation",
        description: `Start building foundational knowledge for ${role.roleTitle}.`,
        status: "pending"
      }
    ]

    interface Resource {
      title: string
      type: string
      link: string
      difficulty: string
    }

    const transformedResources = (resources?.resources || []).map((res: Resource) => ({
      title: res.title,
      type: res.type,
      link: res.link,
      difficulty: res.difficulty
    }))

    const dynamicSuggestions = []
    if (missingSkills.length > 0) {
      dynamicSuggestions.push(`Improve visibility of ${missingSkills.slice(0, 3).join(', ')} in your resume.`)
    }
    dynamicSuggestions.push("Quantify your achievements with data points.")
    dynamicSuggestions.push(`Tailor your summary specifically for a ${role.roleTitle} position.`)

    const responseData = {
      roleId,
      roleTitle: role.roleTitle,
      extractedSkills: extractedSkills.length > 0 ? extractedSkills : [], 
      missingSkills: missingSkills,
      readinessScore,
      roadmapSteps: finalRoadmapSteps,
      recommendedResources: transformedResources,
      certifications: role.certifications || [],
      resumeSuggestions: dynamicSuggestions
    }

    // Additional debugging logs for verification
    console.log(`[Analysis] Role: ${role.roleTitle}`)
    console.log(`[Analysis] Required Skills: ${requiredSkills.join(', ')}`)
    console.log(`[Analysis] Extracted Skills: ${extractedSkills.join(', ')}`)
    console.log(`[Analysis] Missing Skills: ${missingSkills.join(', ')}`)
    console.log(`[Analysis] Readiness Score: ${readinessScore}%`)

    return NextResponse.json(responseData)
  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
