import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageSkeleton from './components/PageSkeleton'
import ScrollEnhancements from './components/ScrollEnhancements'
import LandingPage from './pages/LandingPage'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-200/80 via-sky-100/70 to-blue-300/60 bg-fixed text-slate-900">
      <ScrollEnhancements />
      <Navbar />
      <main className="flex-1">
        {loading ? <PageSkeleton /> : <LandingPage />}
      </main>
      <Footer />
    </div>
  )
}
