import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Globe, Leaf, Mail, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest-950 text-slate-300 border-t border-emerald-900/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="font-bold text-white text-base">Smart Recycling Assistant</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              AI-powered Universal Waste Intelligence and Management Platform built for smart campuses,
              municipal corporations, and circular economy governance.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-300 bg-emerald-950/80 border border-emerald-800/60 px-3 py-2 rounded-lg w-fit">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Phase 1 Frontend · Phase 2 AI Vision Ready</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform Modules</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/dashboard" className="hover:text-emerald-400 transition">
                  User Dashboard
                </Link>
              </li>
              <li>
                <Link to="/scanner" className="hover:text-emerald-400 transition">
                  AI Waste Scanner
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-emerald-400 transition">
                  Universal Waste Categories
                </Link>
              </li>
              <li>
                <Link to="/disposal-guide" className="hover:text-emerald-400 transition">
                  Smart Disposal Guide
                </Link>
              </li>
              <li>
                <Link to="/recycling-centres" className="hover:text-emerald-400 transition">
                  Nearby Disposal Centres
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Governance & Value</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/waste-to-value" className="hover:text-emerald-400 transition">
                  Waste-to-Value Suggestions
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-emerald-400 transition">
                  Admin & Authority Dashboard
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-emerald-400 transition">
                  Account & Sustainability Goals
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition">
                  Portal Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-emerald-400 transition">
                  Institutional Onboarding
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Standards & Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>Aligned with SWM, E-Waste, Bio-Medical & C&D Compliance Frameworks</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>Smart Campus & Urban Local Body Demonstration Edition</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>sustainability@smartrecycling.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Smart Recycling Assistant. Universal Waste Intelligence Platform.</p>
          <p>Identify Any Waste. Discover Its Value. Dispose of It Responsibly.</p>
        </div>
      </div>
    </footer>
  );
};
