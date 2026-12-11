import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { CategoryIcon } from '../components/CategoryIcon';
import { WASTE_CATEGORIES } from '../data/wasteData';
import { HazardLevel, WasteCategory } from '../types/waste';

export const CategoriesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [hazardFilter, setHazardFilter] = useState<'ALL' | HazardLevel>('ALL');
  const [selected, setSelected] = useState<WasteCategory>(WASTE_CATEGORIES[0]);

  useEffect(() => {
    const streamId = searchParams.get('stream');
    if (streamId) {
      const found = WASTE_CATEGORIES.find((c) => c.id === streamId);
      if (found) setSelected(found);
    }
  }, [searchParams]);

  const filteredCategories = useMemo(() => {
    return WASTE_CATEGORIES.filter((cat) => {
      const matchesHazard = hazardFilter === 'ALL' || cat.hazardLevel === hazardFilter;
      const q = query.toLowerCase();
      const matchesQuery =
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.commonExamples.some((ex) => ex.toLowerCase().includes(q));
      return matchesHazard && matchesQuery;
    });
  }, [query, hazardFilter]);

  const hazardPill = (level: HazardLevel) => {
    switch (level) {
      case 'Low':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Moderate':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'High':
        return 'bg-orange-50 text-orange-800 border-orange-200';
      case 'Critical':
        return 'bg-red-50 text-red-700 border-red-200';
    }
  };

  return (
    <PortalLayout
      title="Universal Waste Categories"
      subtitle="Comprehensive 11-stream waste taxonomy covering domestic, institutional, clinical, industrial, and hazardous materials."
    >
      {/* Search & Filter Bar */}
      <div className="mb-6 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by waste type or example (e.g., batteries, syringes, PET, straw, rubble)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {(['ALL', 'Low', 'Moderate', 'High', 'Critical'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setHazardFilter(lvl)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                hazardFilter === lvl
                  ? 'bg-forest-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lvl === 'ALL' ? 'All Hazards (11)' : `${lvl} Risk`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Category Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredCategories.map((cat) => {
            const isSelected = selected.id === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelected(cat);
                  setSearchParams({ stream: cat.id });
                }}
                className={`text-left p-5 rounded-2xl border transition flex flex-col justify-between ${
                  isSelected
                    ? 'bg-forest-950 text-white border-emerald-500 shadow-lg'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-400 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isSelected
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                          : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      }`}
                    >
                      <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        isSelected
                          ? 'bg-white/10 text-emerald-200 border-emerald-400/30'
                          : hazardPill(cat.hazardLevel)
                      }`}
                    >
                      {cat.hazardLevel} Risk
                    </span>
                  </div>

                  <p
                    className={`text-[11px] font-bold uppercase tracking-wider ${
                      isSelected ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    {cat.streamCode}
                  </p>
                  <h2 className="text-base font-bold mt-0.5">{cat.name}</h2>
                  <p
                    className={`text-xs mt-1.5 line-clamp-2 leading-relaxed ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {cat.description}
                  </p>
                </div>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between text-xs ${
                    isSelected ? 'border-emerald-800/70 text-emerald-300' : 'border-slate-100 text-emerald-700'
                  }`}
                >
                  <span className="font-semibold">{cat.recyclability}</span>
                  <span>{cat.recoveryRatePct}% recovery</span>
                </div>
              </button>
            );
          })}

          {filteredCategories.length === 0 && (
            <div className="sm:col-span-2 p-10 rounded-2xl bg-white border border-slate-200 text-center text-sm text-slate-500">
              No waste categories matched your search criteria.
            </div>
          )}
        </div>

        {/* Sticky Category Detail Inspector */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-forest-900 text-emerald-400 flex items-center justify-center shrink-0">
                <CategoryIcon name={selected.iconName} className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  {selected.streamCode}
                </p>
                <h3 className="text-xl font-extrabold text-slate-900">{selected.name}</h3>
              </div>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full border shrink-0 ${hazardPill(
                selected.hazardLevel
              )}`}
            >
              {selected.hazardLevel} Risk
            </span>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">{selected.description}</p>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[11px] font-semibold uppercase text-slate-500">Designated Stream</p>
              <p className="text-xs font-bold text-slate-900 mt-1">{selected.binColor}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[11px] font-semibold uppercase text-slate-500">Recovery Potential</p>
              <p className="text-xs font-bold text-emerald-700 mt-1">
                {selected.recoveryRatePct}% · {selected.recyclability}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Common Examples
            </p>
            <div className="flex flex-wrap gap-1.5">
              {selected.commonExamples.map((ex) => (
                <span
                  key={ex}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-medium text-slate-700"
                >
                  {ex}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <p className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Best Practices
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {selected.doList.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-red-50/60 border border-red-200">
              <p className="text-xs font-bold text-red-900 flex items-center gap-1.5 mb-2">
                <XCircle className="w-4 h-4 text-red-600" />
                Avoid Doing
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {selected.dontList.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 text-white text-xs space-y-1.5">
            <p className="font-bold text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Circular Value Potential
            </p>
            <p className="text-slate-200">{selected.valuePotential}</p>
            <p className="text-[11px] text-slate-400 pt-1 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              {selected.complianceNote}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              to="/disposal-guide"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
            >
              Disposal Steps
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to={`/recycling-centres?category=${selected.id}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-semibold transition"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-700" />
              Find Drop-off
            </Link>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
};
