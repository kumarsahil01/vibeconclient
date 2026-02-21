import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'

const docLines = [
  { width: '70%', height: 6, color: 'rgba(255,255,255,0.20)' },
  { width: '92%', height: 4, color: 'rgba(255,255,255,0.12)' },
  { width: '58%', height: 4, color: 'rgba(255,255,255,0.12)' },
  { width: '42%', height: 14, color: 'rgba(129,140,248,0.22)', radius: 4 },
  { width: '84%', height: 4, color: 'rgba(255,255,255,0.12)' },
  { width: '73%', height: 4, color: 'rgba(255,255,255,0.12)' },
  { width: '37%', height: 14, color: 'rgba(52,211,153,0.20)', radius: 4 },
  { width: '80%', height: 4, color: 'rgba(255,255,255,0.12)' },
]

const transcriptWidths = ['70%', '62%', '78%', '88%', '53%', '72%', '67%', '81%', '58%', '74%']
const companies = ['Acme Corp', 'TechFlow', 'BuildRight', 'ScaleUp', 'DataPro']

function HomePage() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_28px_rgba(15,23,42,0.08)]">
        <header className="flex items-center gap-4 border-b border-slate-200 px-4 py-3 sm:px-6">
          <div className="flex flex-1 items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-indigo-400 to-indigo-600 text-xs font-extrabold text-white">
              V
            </div>
            <span className="text-sm font-bold text-slate-900">Verum</span>
          </div>

          <nav className="hidden gap-6 text-sm font-medium text-slate-500 md:flex">
            <span>Product</span>
            <span>Pricing</span>
            <span>Docs</span>
          </nav>

          <div className="flex flex-1 justify-end gap-2">
            {isAuthenticated ? (
              <>
                <Button as={Link} to="/dashboard" size="sm">
                  Dashboard
                </Button>
                <Button variant="ghost" size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button as={Link} to="/login" size="sm">
                  Sign In
                </Button>
                <Button as={Link} to="/register" variant="primary" size="sm">
                  Get Started Free
                </Button>
              </>
            )}
          </div>
        </header>

        <section className="bg-gradient-to-b from-indigo-50/70 to-white px-6 py-12 text-center sm:px-10">
          <span className="inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Now in Beta — Join 200+ Product Teams
          </span>

          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Turn customer conversations into product decisions you can trust
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Verum turns messy transcripts, calls, and feedback into structured requirements where every line
            traces to the exact words someone said. No more guessing. No more AI hallucinations.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Button as={Link} to="/register" variant="primary" size="lg">
              Start Free Trial
            </Button>
            <Button as={Link} to="/login" size="lg">
              Watch Demo
            </Button>
          </div>

          <p className="mt-3 text-xs text-slate-400">No credit card required · Setup in 2 minutes</p>
        </section>

        <section className="px-4 pb-8 sm:px-8 sm:pb-10">
          <div className="rounded-xl bg-slate-900 p-1 shadow-[0_20px_50px_rgba(15,23,42,0.22)]">
            <div className="flex items-center gap-2 rounded-t-lg bg-slate-800 px-3 py-2">
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-red-400/60" />
                <span className="h-2 w-2 rounded-full bg-amber-400/60" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
              </div>
              <div className="flex-1 rounded bg-slate-950 px-3 py-1 text-center text-[10px] text-white/30">
                verum.ai/dashboard
              </div>
            </div>

            <div className="flex h-[220px] gap-3 rounded-b-lg bg-slate-950 p-3">
              <aside className="w-28 rounded-md bg-slate-800 p-2">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-4 w-4 rounded bg-indigo-400" />
                  <span className="text-[10px] font-semibold text-white">Verum</span>
                </div>
                {['Dashboard', 'Projects', 'Evidence', 'Generate'].map((item, index) => (
                  <div
                    key={item}
                    className={`mb-1 rounded px-2 py-1 text-[9px] ${
                      index === 0 ? 'bg-white/10 text-white' : 'text-white/45'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </aside>

              <div className="flex flex-1 gap-3">
                <div className="flex-[3] rounded-md bg-slate-800 p-3">
                  <p className="mb-2 text-[9px] text-white/50">Generated Document</p>
                  {docLines.map((line, index) => (
                    <div
                      key={`doc-line-${index}`}
                      className="mb-1"
                      style={{
                        width: line.width,
                        height: `${line.height}px`,
                        background: line.color,
                        borderRadius: `${line.radius ?? 2}px`,
                      }}
                    />
                  ))}
                </div>

                <div className="flex-[2] rounded-md bg-slate-800 p-3">
                  <p className="mb-2 text-[9px] text-white/50">Source Transcript</p>
                  {transcriptWidths.map((width, index) => (
                    <div key={`transcript-${index}`} className="mb-1.5 flex items-center gap-1">
                      <span className={`h-2.5 w-1 rounded ${index === 3 ? 'bg-amber-300/50' : 'bg-transparent'}`} />
                      <span
                        className={`h-1 rounded ${index === 3 ? 'bg-amber-300/30' : 'bg-white/10'}`}
                        style={{ width }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-8 text-center sm:px-8">
          <p className="text-xs text-slate-400">Trusted by product teams at</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {companies.map((company) => (
              <span key={company} className="text-sm font-bold tracking-wide text-slate-400">
                {company}
              </span>
            ))}
          </div>
        </section>
      </section>
    </main>
  )
}

export default HomePage
