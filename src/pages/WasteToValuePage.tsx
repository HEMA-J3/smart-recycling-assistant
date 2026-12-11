import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, CheckCircle2, Leaf, Sparkles, TrendingUp } from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { CategoryIcon } from '../components/CategoryIcon';
import { useApp } from '../context/AppContext';
import { WASTE_CATEGORIES, WASTE_TO_VALUE_IDEAS } from '../data/wasteData';
import { WasteToValueIdea } from '../types/waste';

export const WasteToValuePage: React.FC = () => {
  const { savedIdeaIds, toggleSaveIdea } = useApp();
  const [scaleFilter, setScaleFilter] = useState<'ALL' | WasteToValueIdea['scale']>('ALL');

  const filteredIdeas = useMemo(() => {
    return WASTE_TO_VALUE_IDEAS.filter(
      (idea) => scaleFilter === 'ALL' || idea.scale === scaleFilter
    );
  }, [scaleFilter]);

  const getCategory = (id: string) =>
    WASTE_CATEGORIES.find((c) => c.id === id) ?? WASTE_CATEGORIES[0];

  return (
    <PortalLayout
      title="Waste-to-Value Suggestions"
      subtitle="Circular economy models transforming segregated campus and municipal waste into economic and ecological value."
      actions={
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
            Sample Playbook Data
          </span>
          <Link
            to="/profile"
            className="px-4 py-2 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold transition"
          >
            Saved Ideas ({savedIdeaIds.length})
          </Link>
        </div>
      }
    >
      {/* Banner */}
      <div className="mb-6 rounded-2xl bg-gradient-to-r from-forest-950 to-emerald-900 text-white p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1.5">
            <TrendingUp className="w-4 h-4" />
            Circular Economy Playbooks
          </div>
          <h2 className="text-xl font-bold">Discover Tangible Value Inside Segregated Streams</h2>
          <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
            Bookmark viable campus, municipal, or industrial recovery models to build sustainability
            proposals for college management, Smart City boards, or hackathon pitches.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {(['ALL', 'Campus', 'Municipal', 'Industrial', 'Household'] as const).map((scale) => (
            <button
              key={scale}
              type="button"
              onClick={() => setScaleFilter(scale)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                scaleFilter === scale
                  ? 'bg-emerald-400 text-forest-950 font-bold'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {scale === 'ALL' ? 'All Scales' : scale}
            </button>
          ))}
        </div>
      </div>

      {/* Idea Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredIdeas.map((idea) => {
          const cat = getCategory(idea.categoryId);
          const isSaved = savedIdeaIds.includes(idea.id);

          return (
            <div
              key={idea.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-emerald-300 transition"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                      <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                          {cat.shortName}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {idea.scale} Scale
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mt-0.5">{idea.title}</h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSaveIdea(idea.id)}
                    aria-label="Bookmark idea"
                    className={`p-2 rounded-xl border transition shrink-0 ${
                      isSaved
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                        : 'border-slate-200 text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                  </button>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{idea.summary}</p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <p className="text-[11px] font-bold uppercase text-emerald-800 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Economic Value
                    </p>
                    <p className="text-xs font-bold text-slate-900 mt-1">{idea.estimatedValue}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold uppercase text-slate-500 flex items-center gap-1">
                      <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                      Carbon Impact
                    </p>
                    <p className="text-xs font-bold text-slate-900 mt-1">
                      ~{idea.co2SavedPerTonKg} kg CO₂e saved / ton
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Implementation Requirements
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {idea.requirements.map((req) => (
                      <li key={req} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">
                  <strong className="text-slate-900">Output:</strong> {idea.outputProduct}
                </span>
                <button
                  type="button"
                  onClick={() => toggleSaveIdea(idea.id)}
                  className={`px-3.5 py-2 rounded-xl font-semibold shrink-0 transition ${
                    isSaved
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-forest-900 text-white hover:bg-forest-800'
                  }`}
                >
                  {isSaved ? 'Saved to Profile' : 'Save Initiative'}
                </button>
              </div>
            </div>
          );
        })}

        {filteredIdeas.length === 0 && (
          <div className="lg:col-span-2 p-10 rounded-2xl bg-white border border-slate-200 text-center text-sm text-slate-500">
            No circular initiatives matched this scale filter. Select &quot;All Scales&quot; to see all models.
          </div>
        )}
      </div>
    </PortalLayout>
  );
};
