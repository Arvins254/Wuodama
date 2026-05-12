import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield } from 'lucide-react'
import { TOTP } from 'otpauth'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function TwoFactorVerify() {
  const { profile, setTotpVerified, signOut } = useAuth()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault()
    if (!profile?.totp_secret) {
      toast.error('2FA not configured')
      return
    }
    if (code.length !== 6) {
      toast.error('Enter the 6-digit code')
      return
    }
    setLoading(true)
    try {
      const totp = new TOTP({
        secret: profile.totp_secret,
        algorithm: 'SHA1',
        digits: 6,
        period: 30,
      })
      const delta = totp.validate({ token: code, window: 1 })
      if (delta === null) {
        toast.error('Invalid code. Please try again.')
        setLoading(false)
        return
      }
      setTotpVerified(true)
      toast.success('Verified!')
      navigate(profile.role === 'admin' ? '/admin' : '/app')
    } catch {
      toast.error('Verification failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4">
              <Shield size={28} className="text-green-600" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 text-center">Two-Factor Authentication</h1>
            <p className="text-sm text-gray-500 text-center mt-1">
              Enter the 6-digit code from your authenticator app
            </p>
          </div>

          <form onSubmit={handleVerify} className="space-y-4">
            <input
              type="text"
              className="input-field text-center text-2xl font-mono tracking-[0.5em]"
              placeholder="000000"
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              autoFocus
            />
            <button
              type="submit"
              disabled={loading || code.length !== 6}
              className="w-full btn-primary flex items-center justify-center py-3 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Verify'
              )}
            </button>
          </form>

          <button
            onClick={() => signOut().then(() => navigate('/login'))}
            className="w-full mt-4 text-sm text-gray-500 hover:text-gray-700 text-center"
          >
            Sign out and go back
          </button>
        </div>
      </div>
    </div>
  )
}
