import { useEffect, useState } from "react"
import { Routes, Route } from "react-router-dom"
import Dashboard from "@/pages/Dashboard"
import AddCourse from "@/pages/AddCourse"
import CourseDetail from "@/pages/CourseDetail"
import NotFound from "@/pages/NotFound"

const STORAGE_KEY = "attendance-tracker"

export default function App() {
  const [courses, setCourses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]")
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(courses))
  }, [courses])

  const addCourse = (course) => setCourses((prev) => [...prev, course])

  const updateCourse = (updated) =>
    setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))

  const deleteCourse = (id) =>
    setCourses((prev) => prev.filter((c) => c.id !== id))

  return (
    <Routes>
      <Route path="/" element={<Dashboard courses={courses} />} />
      <Route path="/add" element={<AddCourse courses={courses} onAdd={addCourse} />} />
      <Route
        path="/courses/:id"
        element={<CourseDetail courses={courses} onUpdate={updateCourse} onDelete={deleteCourse} />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
