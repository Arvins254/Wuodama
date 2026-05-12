import { useState, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, BarChart3 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const { signIn, profile } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await signIn(email, password)
    setLoading(false)
    if (error) {
      toast.error(error.message || 'Invalid credentials')
      return
    }
    // AuthContext will fetch profile; check totp after
    setTimeout(() => {
      if (profile?.totp_enabled) {
        navigate('/verify-2fa')
      } else if (profile?.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/app')
      }
    }, 300)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col w-1/2 bg-gradient-to-br from-green-700 to-green-900 p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full" />
        </div>
        <Link to="/" className="flex items-center gap-2.5 relative z-10">
          <WuodamaLogo />
          <span className="font-bold text-xl">Wuodama</span>
        </Link>
        <div className="flex-1 flex flex-col justify-center relative z-10">
          <h2 className="text-3xl font-bold mb-4">Welcome back</h2>
          <p className="text-green-200 text-lg leading-relaxed mb-8">
            Access your Google Business analytics dashboard and track your performance in real time.
          </p>
          <div className="space-y-4">
            {[
              { icon: BarChart3, text: 'Real-time GBP performance data' },
              { icon: BarChart3, text: 'Automated GA4 website analytics' },
              { icon: BarChart3, text: 'Secure 2FA protected access' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon size={16} />
                </div>
                <span className="text-green-100 text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="text-green-300 text-sm relative z-10">© 2026 Wuodama Analytics</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <WuodamaLogo />
            <span className="font-bold text-gray-900">Wuodama</span>
          </Link>
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Sign in to your account</h1>
            <p className="text-gray-500 text-sm">Enter your credentials to continue</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Email address</label>
              <input
                type="email"
                className="input-field"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label mb-0">Password</label>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  className="input-field pr-11"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Sign In'
              )}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-green-600 font-semibold hover:text-green-700">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

function WuodamaLogo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill="#16a34a" />
      <path d="M16 6C16 6 9 12 9 18C9 21.866 12.134 25 16 25C19.866 25 23 21.866 23 18C23 12 16 6 16 6Z" fill="white" />
      <line x1="16" y1="7" x2="16" y2="22" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12C12 12 16 13.5 20 12" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10.5 16.5C10.5 16.5 16 18 21.5 16.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}
