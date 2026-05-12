import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Copy, CheckCircle2 } from 'lucide-react'
import { TOTP } from 'otpauth'
import QRCode from 'qrcode'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function TwoFactorSetup() {
  const { user, refreshProfile, setTotpVerified } = useAuth()
  const navigate = useNavigate()
  const [secret, setSecret] = useState('')
  const [qrUrl, setQrUrl] = useState('')
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const totp = new TOTP({
      issuer: 'Wuodama',
      label: user?.email ?? 'user',
      algorithm: 'SHA1',
      digits: 6,
      period: 30,
    })
    const s = totp.secret.base32
    setSecret(s)
    const uri = totp.toString()
    QRCode.toDataURL(uri, { width: 200, margin: 2 }).then(setQrUrl)
  }, [user?.email])

  const handleCopy = () => {
    navigator.clipboard.writeText(secret)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleVerify = async () => {
    if (code.length !== 6) {
      toast.error('Enter the 6-digit code from your app')
      return
    }
    setLoading(true)
    try {
      const totp = new TOTP({
        secret: secret,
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
      await supabase
        .from('profiles')
        .update({ totp_secret: secret, totp_enabled: true, totp_verified: true })
        .eq('id', user!.id)

      await refreshProfile()
      setTotpVerified(true)
      toast.success('2FA enabled successfully!')
      navigate('/app')
    } catch {
      toast.error('Verification failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-soft p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
              <Shield size={24} className="text-green-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Set Up Two-Factor Authentication</h1>
              <p className="text-sm text-gray-500">Required for account security</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-600 mb-1 font-medium">Step 1</p>
              <p className="text-sm text-gray-500">Open your authenticator app (Google Authenticator, Authy, etc.) and scan this QR code:</p>
            </div>

            <div className="flex justify-center">
              {qrUrl ? (
                <div className="p-3 bg-white border-2 border-gray-200 rounded-xl">
                  <img src={qrUrl} alt="2FA QR Code" className="w-40 h-40" />
                </div>
              ) : (
                <div className="w-40 h-40 bg-gray-100 rounded-xl animate-pulse" />
              )}
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2 font-medium">Or enter this key manually:</p>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-3">
                <code className="flex-1 text-xs text-gray-700 break-all font-mono">{secret}</code>
                <button
                  onClick={handleCopy}
                  className="flex-shrink-0 p-1.5 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  {copied ? <CheckCircle2 size={16} className="text-green-600" /> : <Copy size={16} className="text-gray-500" />}
                </button>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2 font-medium">Step 2 — Verify your code:</p>
              <input
                type="text"
                className="input-field text-center text-xl font-mono tracking-widest"
                placeholder="000000"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
              />
            </div>

            <button
              onClick={handleVerify}
              disabled={loading || code.length !== 6}
              className="w-full btn-primary flex items-center justify-center py-3 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Enable 2FA & Continue'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
