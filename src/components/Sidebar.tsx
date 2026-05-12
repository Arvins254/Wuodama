import { Link, useLocation } from 'react-router-dom'
import { BarChart3, Globe, Settings, LogOut, X, Star } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

interface SidebarProps {
  open: boolean
  onClose: () => void
  basePath: string
  navItems: Array<{ to: string; icon: React.ElementType; label: string }>
}

export default function Sidebar({ open, onClose, basePath, navItems }: SidebarProps) {
  const location = useLocation()
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    toast.success('Signed out')
    navigate('/login')
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-100 z-40
        flex flex-col transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2.5">
            <WuodamaLogo />
            <span className="font-bold text-gray-900">Wuodama</span>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1 text-gray-400 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        {/* User info */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-semibold text-green-700">
                {profile?.full_name?.charAt(0)?.toUpperCase() || profile?.email?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {profile?.full_name || 'User'}
              </p>
              <p className="text-xs text-gray-500 truncate">{profile?.email}</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => {
            const active = location.pathname === item.to || location.pathname.startsWith(item.to + '/')
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={`sidebar-link ${active ? 'sidebar-link-active' : 'sidebar-link-inactive'}`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-gray-100 space-y-1">
          <button
            onClick={handleSignOut}
            className="sidebar-link sidebar-link-inactive w-full text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}

function WuodamaLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="16" fill="#16a34a" />
      <path d="M16 6C16 6 9 12 9 18C9 21.866 12.134 25 16 25C19.866 25 23 21.866 23 18C23 12 16 6 16 6Z" fill="white" />
      <line x1="16" y1="7" x2="16" y2="22" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12C12 12 16 13.5 20 12" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10.5 16.5C10.5 16.5 16 18 21.5 16.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

export { BarChart3 as GBPIcon, Globe as WebsiteIcon, Settings as SettingsIcon, Star as ReviewsIcon }
