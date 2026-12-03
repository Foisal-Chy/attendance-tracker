import { useEffect } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function PageLayout({ title, children }) {
  useEffect(() => {
    document.title = `${title} | Attendance Tracker`
  }, [title])

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-3xl items-center justify-between p-4">
          <Link to="/" className="text-lg font-bold">
            📅 Attendance Tracker
          </Link>
          <Button asChild size="sm">
            <Link to="/add">+ Add Course</Link>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-4 p-4">
        <h1 className="text-2xl font-bold">{title}</h1>
        {children}
      </main>
    </div>
  )
}
