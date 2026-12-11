import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Building2,
  Camera,
  CheckCircle2,
  Cpu,
  Globe2,
  Layers,
  Leaf,
  MapPin,
  Recycle,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CategoryIcon } from '../components/CategoryIcon';
import { EcoIllustration } from '../components/EcoIllustration';
import { WASTE_CATEGORIES } from '../data/wasteData';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-forest-950 text-white">
        <div className="absolute inset-0 bg-eco-grid opacity-50 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold tracking-wide uppercase mb-6">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                AI-Powered Universal Waste Intelligence &amp; Management Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
                SMART RECYCLING ASSISTANT
              </h1>

              <p className="mt-5 text-xl sm:text-2xl font-semibold text-emerald-300 leading-snug">
                Identify Any Waste. Discover Its Value. Dispose of It Responsibly.
              </p>

              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                An institutional-grade circular economy platform designed for college campuses,
                smart cities, and environmental authorities—unifying 11 universal waste streams,
                compliance-ready disposal protocols, verified recycling centres, and an AI-ready
                vision scanner pipeline.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-forest-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/50 transition"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#features"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm sm:text-base transition"
                >
                  Explore Features
                </a>
                <Link
                  to="/scanner"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-emerald-300 hover:text-white hover:bg-white/10 font-medium text-sm transition"
                >
                  <Camera className="w-4 h-4" />
                  Launch Scanner
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-emerald-900/70 max-w-xl">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">11</p>
                  <p className="text-xs text-emerald-200/80 mt-0.5">Universal Waste Streams</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400">12</p>
                  <p className="text-xs text-emerald-200/80 mt-0.5">Integrated Portal Modules</p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white">100%</p>
                  <p className="text-xs text-emerald-200/80 mt-0.5">Compliance &amp; Traceability</p>
                </div>
              </div>
            </div>

            {/* Hero Showcase Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-forest-900/90 border border-emerald-700/50 p-6 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between pb-4 border-b border-emerald-800/70">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                      <Recycle className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Platform Architecture Preview</p>
                      <p className="text-[11px] text-emerald-300/80">Phase 1 Frontend Live · Phase 2 Vision Ready</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Demo Ready
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {[
                    {
                      title: 'Universal Waste Taxonomy',
                      desc: 'Household, Plastic, Paper, Food, Sanitary, E-Waste, Medical, Industrial, Agri, C&D & Hazardous.',
                      icon: Layers,
                      link: '/categories',
                    },
                    {
                      title: 'Camera & Image Upload Interface',
                      desc: 'Live webcam capture and upload pipeline prepared for Phase 2 computer-vision API.',
                      icon: Camera,
                      link: '/scanner',
                    },
                    {
                      title: 'Smart Disposal & Compliance Rules',
                      desc: 'Colour-coded bin routing, safety PPE, and statutory handling protocols.',
                      icon: BookOpen,
                      link: '/disposal-guide',
                    },
                    {
                      title: 'Circular Waste-to-Value Engine',
                      desc: 'Turn institutional waste streams into Bio-CNG, rPET pavers, biochar & refurbished hardware.',
                      icon: Sparkles,
                      link: '/waste-to-value',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.title}
                        to={item.link}
                        className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-forest-950/70 hover:bg-forest-950 border border-emerald-800/50 hover:border-emerald-500/60 transition group"
                      >
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/25">
                          <Icon className="w-4 h-4 text-emerald-400" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-white group-hover:text-emerald-300 transition">
                            {item.title}
                          </p>
                          <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{item.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT THE PROJECT */}
      <section id="about" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                About the Project
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Bridging Everyday Disposal with Institutional Environmental Governance
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Most recycling platforms only address household plastic and paper—ignoring critical
                streams like biomedical waste, sanitary hygiene, laboratory chemicals, agricultural
                stubble, and construction debris. Misclassification contaminates recoverable materials
                and endangers sanitation workers.
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                <strong>Smart Recycling Assistant</strong> establishes a unified digital backbone for
                universities, municipal corporations, and industrial parks. Users capture or log waste
                items, follow verified disposal steps, locate certified facilities, and unlock economic
                value from circular recovery.
              </p>
              <div className="mt-6 rounded-2xl overflow-hidden shadow-md border border-emerald-900/15">
                <EcoIllustration />
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Building2,
                  title: 'For College Authorities',
                  desc: 'Track hostel mess organics, lab chemicals, paper banks, and campus e-waste audits in one portal.',
                },
                {
                  icon: ShieldCheck,
                  title: 'For Government Officials',
                  desc: 'Monitor SWM, Biomedical, E-Waste, and C&D compliance with verified MRF & TSDF directories.',
                },
                {
                  icon: Cpu,
                  title: 'Built for AI Expansion',
                  desc: 'Clean Phase 1 frontend architecture engineered to connect a vision classifier in Phase 2.',
                },
                {
                  icon: Globe2,
                  title: 'Zero Fake Predictions',
                  desc: 'Transparent manual logging & metadata capture until the live ML inference backend is deployed.',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-emerald-700" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-base">{card.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section id="features" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Key Features
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Comprehensive Modules for End-to-End Waste Intelligence
            </h2>
            <p className="mt-3 text-slate-600">
              Every screen is built with reusable components, clear role workflows, and actionable controls.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Camera,
                title: 'AI-Ready Camera & Upload Scanner',
                desc: 'Capture waste directly via device camera or upload photos with frame inspection and Phase 1 structured logging.',
                to: '/scanner',
                cta: 'Open Scanner',
              },
              {
                icon: Layers,
                title: '11-Stream Universal Taxonomy',
                desc: 'Detailed handling specs, hazard levels, recovery rates, and do’s & don’ts for all 11 waste categories.',
                to: '/categories',
                cta: 'Browse Categories',
              },
              {
                icon: BookOpen,
                title: 'Smart Disposal Guide',
                desc: 'Step-by-step preparation protocols, PPE requirements, and statutory bin colour guidance.',
                to: '/disposal-guide',
                cta: 'View Protocols',
              },
              {
                icon: MapPin,
                title: 'Verified Recycling Centres',
                desc: 'Filter authorized MRFs, e-waste recyclers, CBWTFs, and bio-compost plants and schedule drop-offs.',
                to: '/recycling-centres',
                cta: 'Find Centres',
              },
              {
                icon: Sparkles,
                title: 'Waste-to-Value Engine',
                desc: 'Discover actionable circular economy models—from Bio-CNG and biochar to recycled aggregates.',
                to: '/waste-to-value',
                cta: 'Explore Ideas',
              },
              {
                icon: BarChart3,
                title: 'User & Authority Dashboards',
                desc: 'Monitor personal diversion metrics alongside institutional compliance, centre audits, and stream analytics.',
                to: '/admin',
                cta: 'Inspect Dashboards',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-lg hover:border-emerald-300 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-forest-900 text-emerald-400 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{feat.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                  </div>
                  <Link
                    to={feat.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    {feat.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-forest-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Workflow Architecture
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              How Smart Recycling Assistant Works
            </h2>
            <p className="mt-3 text-slate-300">
              A clear four-stage pipeline from physical waste capture to verified circular recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Capture or Upload',
                desc: 'Use the live webcam capture or upload an item image in the AI Waste Scanner interface.',
              },
              {
                step: '02',
                title: 'Identify & Classify',
                desc: 'Log into one of 11 Universal Waste Categories today; Phase 2 plugs in automated vision classification.',
              },
              {
                step: '03',
                title: 'Follow Smart Protocol',
                desc: 'Receive exact bin colour rules, rinsing/wrapping steps, and hazard precautions before disposal.',
              },
              {
                step: '04',
                title: 'Route & Recover Value',
                desc: 'Schedule drop-off at a verified recycling centre and unlock Waste-to-Value circular insights.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-forest-900/70 border border-emerald-800/60 relative"
              >
                <span className="text-xs font-extrabold tracking-widest text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-full">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORTED WASTE CATEGORIES */}
      <section id="categories" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                11 Supported Streams
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Supported Waste Categories
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                Covering domestic, institutional, clinical, agricultural, industrial, construction, and
                hazardous waste streams under one unified taxonomy.
              </p>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold shrink-0 transition"
            >
              Explore All 11 Categories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {WASTE_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/categories?stream=${cat.id}`}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-emerald-400 hover:shadow-md transition group"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition">
                    <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {cat.hazardLevel} Risk
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 group-hover:text-emerald-800 transition">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{cat.description}</p>
                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-medium text-emerald-700">{cat.recyclability}</span>
                  <span className="text-slate-400">{cat.recoveryRatePct}% recovery</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENVIRONMENTAL IMPACT SECTION */}
      <section id="impact" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-900 text-white p-8 sm:p-12 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                    <TrendingUp className="w-4 h-4" />
                    Environmental Impact
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                    Sample Benchmark Data
                  </span>
                </div>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  Measurable Circular Impact for Campuses &amp; Cities
                </h2>
                <p className="mt-3 text-sm text-emerald-100/80 leading-relaxed">
                  Projected operational impact benchmarks when deploying source segregation, certified
                  centre routing, and organic bio-conversion across a 5,000-resident campus or urban ward.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/signup"
                    className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-forest-950 font-bold text-sm transition"
                  >
                    Create Institutional Account
                  </Link>
                  <Link
                    to="/waste-to-value"
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition"
                  >
                    View Value Models
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Recycle,
                    stat: '78.4%',
                    label: 'Target Landfill Diversion Rate',
                    note: 'Across organic, paper, plastic & C&D streams',
                  },
                  {
                    icon: Leaf,
                    stat: '42.6 Tons',
                    label: 'Annual CO₂e Reduction Potential',
                    note: 'Per 5,000-user campus deployment benchmark',
                  },
                  {
                    icon: Award,
                    stat: '100%',
                    label: 'Hazardous & Biomedical Isolation',
                    note: 'Zero co-mingling with general municipal bins',
                  },
                  {
                    icon: CheckCircle2,
                    stat: '6 Verified',
                    label: 'Pre-Mapped Recovery Nodes',
                    note: 'MRFs, WEEE, Bio-CNG & TSDF facility templates',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="p-5 rounded-2xl bg-white/10 border border-emerald-400/20 backdrop-blur-sm"
                    >
                      <Icon className="w-5 h-5 text-emerald-300 mb-2" />
                      <p className="text-2xl sm:text-3xl font-extrabold text-white">{item.stat}</p>
                      <p className="text-sm font-semibold text-emerald-200 mt-1">{item.label}</p>
                      <p className="text-xs text-slate-300 mt-1">{item.note}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
