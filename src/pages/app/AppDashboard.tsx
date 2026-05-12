import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { BarChart3, Globe, Settings, Star, LayoutDashboard, Menu } from 'lucide-react'
import Sidebar from '@/components/Sidebar'
import GBPAnalytics from './GBPAnalytics'
import WebsiteAnalytics from './WebsiteAnalytics'
import ReviewsPage from './ReviewsPage'
import SettingsPage from './SettingsPage'
import OverviewPage from './OverviewPage'

const navItems = [
  { to: '/app', icon: LayoutDashboard, label: 'Overview' },
  { to: '/app/gbp', icon: BarChart3, label: 'Google Business' },
  { to: '/app/website', icon: Globe, label: 'Website Analytics' },
  { to: '/app/reviews', icon: Star, label: 'Reviews' },
  { to: '/app/settings', icon: Settings, label: 'Settings' },
]

export default function AppDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} basePath="/app" navItems={navItems} />

      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center px-6 gap-4 sticky top-0 z-20">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <div className="flex items-center gap-2 text-xs text-gray-500 bg-green-50 border border-green-100 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            Data auto-syncs every 6 hours
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
          <Routes>
            <Route index element={<OverviewPage />} />
            <Route path="gbp" element={<GBPAnalytics />} />
            <Route path="website" element={<WebsiteAnalytics />} />
            <Route path="reviews" element={<ReviewsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
