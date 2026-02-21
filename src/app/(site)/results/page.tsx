import ResultsDashboard from '@/components/ResultsDashboard'

export default function ResultsPage() {
  return (
    <div className="container py-12 min-h-[90vh]">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Your Career Analysis</h1>
        <p className="text-muted-foreground">Based on your resume and selected goal.</p>
      </div>
      <ResultsDashboard />
    </div>
  )
}
