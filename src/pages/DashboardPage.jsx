import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'

function DashboardPage() {
  const { user, logout } = useAuth()

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.08)] sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-indigo-600">Protected Route</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-2 text-slate-600">
              Signed in as <span className="font-semibold">{user?.email}</span>
            </p>
          </div>

          <div className="flex gap-2">
            <Button as={Link} to="/" size="sm">
              Back to Home
            </Button>
            <Button variant="ghost" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h2 className="font-semibold text-slate-800">What to build next</h2>
            <p className="mt-2 text-sm text-slate-600">
              Replace this sample card with product analytics, project summaries, or your own widgets.
            </p>
          </article>
          <article className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <h2 className="font-semibold text-slate-800">Auth wiring</h2>
            <p className="mt-2 text-sm text-slate-600">
              `login/register` are mock handlers in `src/context/AuthContext.jsx`. Connect your API here.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default DashboardPage
