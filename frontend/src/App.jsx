import { useEffect, useState } from 'react'

function App() {
  const [health, setHealth] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(setHealth)
      .catch((err) => setError(err.message))
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-2xl bg-white p-8 shadow-sm border border-slate-200">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Dental Demo
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Spring Boot + React + Tailwind CSS starter.
        </p>

        <div className="mt-6 rounded-xl bg-slate-50 p-4 border border-slate-200">
          <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Backend Status
          </div>
          {health ? (
            <div className="mt-2 text-sm text-emerald-700 font-medium">
              {health.status} — {health.service}
            </div>
          ) : error ? (
            <div className="mt-2 text-sm text-amber-700">
              Backend offline ({error})
            </div>
          ) : (
            <div className="mt-2 text-sm text-slate-500">Checking...</div>
          )}
        </div>
      </div>
    </main>
  )
}

export default App
