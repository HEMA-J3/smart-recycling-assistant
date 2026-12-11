import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Leaf } from 'lucide-react';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50">
      {/* Left Brand Panel */}
      <div className="lg:col-span-5 bg-forest-950 text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-eco-grid opacity-40 pointer-events-none" />
        <div className="relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-emerald-300 hover:text-white transition mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <p className="font-bold text-lg leading-tight">Smart Recycling Assistant</p>
              <p className="text-xs text-emerald-300/80">Universal Waste Intelligence Platform</p>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold leading-snug mb-4">
            Identify Any Waste. Discover Its Value. Dispose of It Responsibly.
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed mb-8">
            Built for smart campuses, urban local bodies, and sustainability pioneers to standardize
            waste segregation, compliance tracking, and circular recovery.
          </p>

          <div className="space-y-3.5 text-sm text-emerald-100">
            {[
              '11 Universal Waste Categories with compliance standards',
              'Camera & upload pipeline ready for Phase 2 AI Vision',
              'Verified recycling centres & Waste-to-Value playbooks',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-emerald-300/70 mt-10">
          Institutional & Civic Demonstration Edition
        </p>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-7 sm:p-9">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
            <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
