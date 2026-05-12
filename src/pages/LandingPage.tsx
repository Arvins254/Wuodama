import { Link } from 'react-router-dom'
import {
  BarChart3, MapPin, Star, TrendingUp, Users, Globe, Shield,
  CheckCircle2, ArrowRight, Phone, Eye, Navigation, ChevronRight,
  Zap, RefreshCw, Bell
} from 'lucide-react'

const HERO_IMAGE = 'https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop'

const floatingStats = [
  { label: 'Profile Views', value: '+247%', icon: Eye, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Direction Requests', value: '+189%', icon: Navigation, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Client Satisfaction', value: '4.9★', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
  { label: 'Businesses Optimized', value: '50+', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
]

const features = [
  {
    icon: BarChart3,
    title: 'Google Business Analytics',
    desc: 'Track profile views, call clicks, direction requests, and search impressions from your GBP listing in one clean dashboard.',
    color: 'bg-green-100 text-green-700',
  },
  {
    icon: Globe,
    title: 'Website Performance Tracking',
    desc: 'Monitor sessions, users, organic traffic, bounce rates and more pulled directly from Google Analytics 4.',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    icon: Zap,
    title: 'Automated Insights',
    desc: 'Data is fetched and synced automatically throughout the day so your dashboard always reflects the latest numbers.',
    color: 'bg-amber-100 text-amber-700',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    desc: 'Enterprise-grade security with OAuth 2.0, 2FA enforcement, and role-based access so your data stays yours.',
    color: 'bg-rose-100 text-rose-700',
  },
  {
    icon: TrendingUp,
    title: 'Historical Trends',
    desc: 'View week-over-week and month-over-month trends to understand your growth trajectory and seasonal patterns.',
    color: 'bg-teal-100 text-teal-700',
  },
  {
    icon: Bell,
    title: 'Sync Notifications',
    desc: 'Get notified when new data is imported so you always know your dashboard is fresh and up to date.',
    color: 'bg-purple-100 text-purple-700',
  },
]

const steps = [
  {
    num: '01',
    title: 'Connect Your Accounts',
    desc: 'Link your Google Business Profile and GA4 property in minutes using our secure OAuth flow. No technical knowledge required.',
    icon: Users,
  },
  {
    num: '02',
    title: 'Data Syncs Automatically',
    desc: 'We pull your analytics data automatically on a regular schedule. No manual imports, no spreadsheets — it just works.',
    icon: RefreshCw,
  },
  {
    num: '03',
    title: 'View Your Insights',
    desc: 'Access clean, professional dashboards showing exactly how your business performs on Google and your website.',
    icon: BarChart3,
  },
]

const industries = [
  'Restaurants & Cafes', 'Medical & Dental', 'Legal Services', 'Real Estate',
  'Auto & Repair', 'Beauty & Wellness', 'Home Services', 'Retail Shops',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <WuodamaLogo />
            <span className="font-bold text-xl text-gray-900 tracking-tight">Wuodama</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-green-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-green-600 transition-colors">How It Works</a>
            <a href="#industries" className="hover:text-green-600 transition-colors">Industries</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-4 py-2">
              Sign in
            </Link>
            <Link to="/signup" className="btn-primary text-sm py-2 px-5">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-900/60 to-green-900/50" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 text-green-300 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                Google Business Profile Analytics
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Get Found on Google{' '}
                <span className="text-green-400">Before Competitors Do</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg">
                Rank higher, convert search traffic into customers, and track every metric that matters — all in one automated analytics platform built for local businesses.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/signup" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-green-500/30">
                  Book Free GBP Audit
                  <ArrowRight size={18} />
                </Link>
                <a href="#features" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-7 py-3.5 rounded-xl transition-all duration-200 backdrop-blur-sm">
                  View Services & Pricing
                </a>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm text-gray-400">
                <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                <span>No credit card required</span>
                <span className="text-gray-600">•</span>
                <CheckCircle2 size={16} className="text-green-400 flex-shrink-0" />
                <span>Setup in 5 minutes</span>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              {floatingStats.map((stat, i) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 animate-float"
                  style={{ animationDelay: `${i * 0.3}s` }}
                >
                  <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                    <stat.icon size={20} className={stat.color} />
                  </div>
                  <div className="text-2xl font-bold text-white mb-0.5">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile stats row */}
        <div className="absolute bottom-8 left-0 right-0 z-10 lg:hidden overflow-x-auto px-6">
          <div className="flex gap-3 pb-2">
            {floatingStats.map((stat) => (
              <div key={stat.label} className="flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-4 py-3">
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-300 whitespace-nowrap">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-green-600 text-sm font-semibold mb-3">
              <BarChart3 size={16} />
              PLATFORM FEATURES
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Track Google Performance
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Automated data collection, clean visualizations, and actionable insights — all in one place.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-card hover:shadow-elevated transition-shadow duration-200 group">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <f.icon size={22} />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-green-600 text-sm font-semibold mb-3">
              <Zap size={16} />
              HOW IT WORKS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Up and Running in Minutes
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Three simple steps to automated Google Business analytics.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-green-200 to-green-200" />
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg shadow-green-600/20">
                      <step.icon size={28} className="text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-white border-2 border-green-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-green-600">{i + 1}</span>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-green-600 tracking-widest mb-2">{step.num}</div>
                  <h3 className="font-semibold text-gray-900 text-lg mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Social proof */}
      <section className="py-16 bg-gradient-to-br from-green-600 to-green-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { num: '50+', label: 'Businesses Optimized' },
              { num: '4.9★', label: 'Average Client Rating' },
              { num: '247%', label: 'Avg Profile View Growth' },
              { num: '24/7', label: 'Automated Data Sync' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-4xl font-bold text-white mb-1">{s.num}</div>
                <div className="text-green-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 text-green-600 text-sm font-semibold mb-3">
              <MapPin size={16} />
              INDUSTRIES WE SERVE
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Trusted Across Local Business Sectors
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((ind) => (
              <span key={ind} className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:border-green-300 hover:text-green-700 transition-all duration-150 cursor-default">
                <CheckCircle2 size={14} className="text-green-500" />
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ready to See How You Perform on Google?
          </h2>
          <p className="text-gray-500 text-lg mb-8">
            Connect your Google Business Profile and get a full analytics dashboard in minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/signup" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg">
              Start Free Today
              <ChevronRight size={18} />
            </Link>
            <Link to="/login" className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 hover:border-green-300 hover:text-green-700 font-semibold px-8 py-4 rounded-xl transition-all duration-200">
              Sign in to Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <WuodamaLogo light />
                <span className="font-bold text-xl text-white">Wuodama</span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm">
                Automated Google Business Profile and website analytics platform for local businesses that want to grow their online presence.
              </p>
            </div>
            <div>
              <div className="text-white font-semibold text-sm mb-4">Platform</div>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-green-400 transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-green-400 transition-colors">How It Works</a></li>
                <li><Link to="/login" className="hover:text-green-400 transition-colors">Client Login</Link></li>
                <li><Link to="/signup" className="hover:text-green-400 transition-colors">Get Started</Link></li>
              </ul>
            </div>
            <div>
              <div className="text-white font-semibold text-sm mb-4">Data Sources</div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Phone size={13} className="text-green-500" /> Google Business Profile</li>
                <li className="flex items-center gap-2"><Globe size={13} className="text-green-500" /> Google Analytics 4</li>
                <li className="flex items-center gap-2"><Shield size={13} className="text-green-500" /> OAuth 2.0 Secured</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <span>© 2026 Wuodama. All rights reserved.</span>
            <span className="flex items-center gap-2">
              <Shield size={13} className="text-green-500" /> Secured with 2FA & enterprise-grade encryption
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}

function WuodamaLogo({ light = false }: { light?: boolean }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="16" fill={light ? '#16a34a' : '#16a34a'} />
      <path d="M16 6C16 6 9 12 9 18C9 21.866 12.134 25 16 25C19.866 25 23 21.866 23 18C23 12 16 6 16 6Z" fill="white" />
      <line x1="16" y1="7" x2="16" y2="22" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 12C12 12 16 13.5 20 12" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10.5 16.5C10.5 16.5 16 18 21.5 16.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}
