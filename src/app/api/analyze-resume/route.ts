import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('resume') as File
    const roleId = formData.get('roleId') as string
    const roleTitle = formData.get('roleTitle') as string

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Process file (mock delay)
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock Response Data
    const mockData = {
      roleId,
      roleTitle,
      extractedSkills: ["React", "JavaScript", "HTML/CSS", "Git"],
      missingSkills: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS"],
      roadmapSteps: [
        {
          title: "Learn TypeScript Fundamentals",
          description: "Understanding types, interfaces, and generics is crucial for modern development.",
          status: "pending"
        },
        {
          title: "Master Next.js App Router",
          description: "Deep dive into server components, routing, and data fetching.",
          status: "pending"
        },
        {
          title: "Build a Full Stack Project with Sanity",
          description: "Apply your skills by building a real-world application connected to a headless CMS.",
          status: "pending"
        },
        {
          title: "Deploy to Vercel",
          description: "Learn CI/CD pipelines and edge functions.",
          status: "pending"
        }
      ],
      recommendedResources: [
        { title: "Next.js Documentation", type: "Docs", link: "https://nextjs.org/docs", difficulty: "Beginner" },
        { title: "TypeScript for Beginners", type: "YouTube", link: "https://youtube.com", difficulty: "Beginner" },
        { title: "Advanced React Patterns", type: "Course", link: "https://frontendmasters.com", difficulty: "Advanced" }
      ],
      certifications: [
        "Meta Frontend Developer Certificate",
        "AWS Certified Developer - Associate"
      ],
      resumeSuggestions: [
        "Add more quantifiable results in your project descriptions.",
        "Highlight your experience with modern frontend frameworks.",
        "Include a link to your GitHub portfolio."
      ]
    }

    return NextResponse.json(mockData)
  } catch {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
