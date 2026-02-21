'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle2, XCircle, BookOpen, ExternalLink, Award, FileText } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function ResultsDashboard() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const storedData = localStorage.getItem('analysisResults')
    if (storedData) {
      // eslint-disable-next-line
      setData(JSON.parse(storedData))
    } else {
      // Redirect back if no data found
      // router.push('/get-started')
    }
  }, [router])

  if (!data) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        Loading analysis...
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Target Role</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.roleTitle}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skills Found</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.extractedSkills?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skill Gaps</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.missingSkills?.length || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resources</CardTitle>
            <BookOpen className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.recommendedResources?.length || 0}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="skills" className="space-y-4">
        <TabsList>
          <TabsTrigger value="skills">Skill Gap Analysis</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          <TabsTrigger value="resources">Learning Resources</TabsTrigger>
          <TabsTrigger value="resume">Resume Tips</TabsTrigger>
        </TabsList>

        <TabsContent value="skills" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Skill Breakdown</CardTitle>
              <CardDescription>Comparison of your current skills vs required skills for {data.roleTitle}.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4 flex items-center gap-2"><CheckCircle2 className="text-green-500 h-5 w-5" /> You Have</h4>
                <div className="flex flex-wrap gap-2">
                  {data.extractedSkills?.map((skill: string) => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1">{skill}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4 flex items-center gap-2"><XCircle className="text-red-500 h-5 w-5" /> You Need</h4>
                <div className="flex flex-wrap gap-2">
                  {data.missingSkills?.map((skill: string) => (
                    <Badge key={skill} variant="destructive" className="px-3 py-1">{skill}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Personalized Roadmap</CardTitle>
              <CardDescription>Follow these steps to bridge your skill gap.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative border-l border-muted ml-4 space-y-8 pb-4">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {data.roadmapSteps?.map((step: any, idx: number) => (
                  <div key={idx} className="relative pl-8">
                    <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-background bg-primary ring-4 ring-background" />
                    <div className="space-y-1">
                      <h4 className="text-lg font-semibold leading-none">{step.title}</h4>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {data.recommendedResources?.map((res: any, idx: number) => (
              <Card key={idx}>
                <CardHeader>
                  <CardTitle className="text-lg flex justify-between items-start">
                    {res.title}
                    <Badge variant="outline">{res.type}</Badge>
                  </CardTitle>
                  <CardDescription>{res.difficulty} Level</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={res.link || '#'} target="_blank">
                    <Button variant="secondary" className="w-full">
                      <ExternalLink className="mr-2 h-4 w-4" /> Open Resource
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">Recommended Certifications</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {data.certifications?.map((cert: string, idx: number) => (
                <Card key={idx} className="bg-primary/5 border-primary/20">
                  <CardContent className="flex items-center gap-4 p-6">
                    <Award className="h-8 w-8 text-primary" />
                    <span className="font-semibold text-lg">{cert}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="resume" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Resume Improvement Descriptions</CardTitle>
              <CardDescription>AI-generated suggestions to improve your resume.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {data.resumeSuggestions?.map((suggestion: string, idx: number) => (
                  <li key={idx} className="flex gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground shrink-0" />
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-center pt-8">
        <Link href="/get-started">
          <Button size="lg" variant="outline">Start New Analysis</Button>
        </Link>
      </div>
    </div>
  )
}
