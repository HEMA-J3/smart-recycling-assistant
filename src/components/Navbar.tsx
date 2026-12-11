import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Camera, ChevronDown, Leaf, LogIn, Menu, ShieldCheck, UserCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user } = useApp();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-forest-950/95 backdrop-blur-md border-b border-emerald-900/60 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center group-hover:bg-emerald-500/30 transition">
              <Leaf className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-sm sm:text-base block leading-none text-white">
                Smart Recycling Assistant
              </span>
              <span className="text-[11px] text-emerald-300/80 font-medium tracking-wide">
                Universal Waste Intelligence
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            <Link
              to="/"
              className={`px-3 py-2 rounded-lg transition ${
                isActive('/') ? 'bg-emerald-800/60 text-emerald-200' : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              Home
            </Link>
            <Link
              to="/scanner"
              className={`px-3 py-2 rounded-lg transition flex items-center gap-1.5 ${
                isActive('/scanner')
                  ? 'bg-emerald-800/60 text-emerald-200'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Camera className="w-4 h-4 text-emerald-400" />
              AI Scanner
            </Link>
            <Link
              to="/categories"
              className={`px-3 py-2 rounded-lg transition ${
                isActive('/categories')
                  ? 'bg-emerald-800/60 text-emerald-200'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              Waste Categories
            </Link>
            <Link
              to="/disposal-guide"
              className={`px-3 py-2 rounded-lg transition ${
                isActive('/disposal-guide')
                  ? 'bg-emerald-800/60 text-emerald-200'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              Disposal Guide
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setExploreOpen((v) => !v)}
                className="px-3 py-2 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition flex items-center gap-1"
              >
                Platform
                <ChevronDown className="w-4 h-4" />
              </button>
              {exploreOpen && (
                <div
                  onMouseLeave={() => setExploreOpen(false)}
                  className="absolute right-0 mt-2 w-60 rounded-xl bg-white text-slate-800 shadow-xl border border-slate-200 py-2 z-50"
                >
                  <Link
                    to="/dashboard"
                    onClick={() => setExploreOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    User Dashboard
                  </Link>
                  <Link
                    to="/recycling-centres"
                    onClick={() => setExploreOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Nearby Disposal Centres
                  </Link>
                  <Link
                    to="/waste-to-value"
                    onClick={() => setExploreOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    Waste-to-Value Suggestions
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setExploreOpen(false)}
                    className="block px-4 py-2 text-sm hover:bg-emerald-50 hover:text-emerald-800"
                  >
                    User Profile
                  </Link>
                  <div className="my-1 border-t border-slate-100" />
                  <Link
                    to="/admin"
                    onClick={() => setExploreOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-forest-800 hover:bg-emerald-50"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Admin Dashboard
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="px-3.5 py-2 rounded-lg text-sm font-medium bg-white/10 hover:bg-white/20 text-white transition flex items-center gap-2"
                >
                  <UserCircle className="w-4 h-4 text-emerald-400" />
                  <span>{user.fullName.split(' ')[0]} · Dashboard</span>
                </Link>
                <Link
                  to="/admin"
                  className="px-3.5 py-2 rounded-lg text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-forest-950 transition"
                >
                  Admin View
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 transition flex items-center gap-1.5"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-500 hover:bg-emerald-400 text-forest-950 transition"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-forest-900 border-t border-emerald-800/60 px-4 py-4 space-y-1.5 text-sm">
          {[
            { to: '/', label: 'Home' },
            { to: '/dashboard', label: 'User Dashboard' },
            { to: '/scanner', label: 'AI Waste Scanner' },
            { to: '/categories', label: 'Universal Waste Categories' },
            { to: '/disposal-guide', label: 'Smart Disposal Guide' },
            { to: '/recycling-centres', label: 'Nearby Disposal Centres' },
            { to: '/waste-to-value', label: 'Waste-to-Value Suggestions' },
            { to: '/profile', label: 'User Profile' },
            { to: '/admin', label: 'Admin Dashboard' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 rounded-lg font-medium ${
                isActive(item.to) ? 'bg-emerald-600 text-white' : 'text-slate-100 hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-emerald-800/60 flex gap-2">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-lg border border-emerald-500/50 text-emerald-200 font-medium"
            >
              Login
            </Link>
            <Link
              to="/signup"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 rounded-lg bg-emerald-500 text-forest-950 font-semibold"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
