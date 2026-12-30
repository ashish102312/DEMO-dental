import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-200/80 via-sky-100/70 to-blue-300/60 bg-fixed text-slate-900">
      <Navbar />
      <main className="flex-1">
        <LandingPage />
      </main>
      <Footer />
    </div>
  )
}
