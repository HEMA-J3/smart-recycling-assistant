import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { CategoryIcon } from '../components/CategoryIcon';
import { DISPOSAL_PROTOCOLS, WASTE_CATEGORIES } from '../data/wasteData';
import { WasteCategoryId } from '../types/waste';

const BIN_MATRIX = [
  {
    color: 'Emerald Green Bin',
    dotClass: 'bg-emerald-500',
    streams: 'Food & Organic Waste, Garden & Agri Biomass',
    rule: 'Keep completely free of plastic sachets, foil, and glass.',
  },
  {
    color: 'Blue Dry Recyclable Bin',
    dotClass: 'bg-sky-500',
    streams: 'Clean Plastic (#1–#5), Paper, Cardboard, Metal Cans',
    rule: 'Empty, rinse, and dry items so cellulose fibres stay uncontaminated.',
  },
  {
    color: 'Red / White Hygiene & Bio Bin',
    dotClass: 'bg-rose-500',
    streams: 'Sanitary Waste & Biomedical / Sharps (Puncture-Proof)',
    rule: 'Wrap sanitary items securely; route clinical sharps only to CBWTF.',
  },
  {
    color: 'Amber E-Waste & Hazardous Vault',
    dotClass: 'bg-amber-500',
    streams: 'Electronics, Lithium Cells, Lab Chemicals, Paints',
    rule: 'Insulate battery terminals and preserve chemical SDS labels.',
  },
];

export const DisposalGuidePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<WasteCategoryId | 'ALL'>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleProtocols =
    selectedCategory === 'ALL'
      ? DISPOSAL_PROTOCOLS
      : DISPOSAL_PROTOCOLS.filter((p) => p.categoryId === selectedCategory);

  const activeCategoryObj =
    selectedCategory === 'ALL'
      ? null
      : WASTE_CATEGORIES.find((c) => c.id === selectedCategory) ?? null;

  const handleCopyChecklist = (id: string, title: string, steps: string[]) => {
    const text = `${title}\n${steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}`;
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <PortalLayout
      title="Smart Disposal Guide"
      subtitle="Standardized segregation protocols, safety PPE, and colour-coded bin compliance."
      actions={
        <Link
          to="/recycling-centres"
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
        >
          Find Authorized Centres
        </Link>
      }
    >
      {/* Colour-Coded Bin Standard Matrix */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {BIN_MATRIX.map((bin) => (
          <div key={bin.color} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2.5 mb-2">
              <span className={`w-3.5 h-3.5 rounded-full ${bin.dotClass}`} />
              <h2 className="text-sm font-bold text-slate-900">{bin.color}</h2>
            </div>
            <p className="text-xs font-semibold text-emerald-800">{bin.streams}</p>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{bin.rule}</p>
          </div>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="mb-6 flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
            selectedCategory === 'ALL'
              ? 'bg-forest-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          All Standard Protocols
        </button>
        {WASTE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
              selectedCategory === cat.id
                ? 'bg-emerald-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {/* Category-specific quick card if a stream without a separate long protocol is chosen */}
      {activeCategoryObj && visibleProtocols.length === 0 && (
        <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <CategoryIcon name={activeCategoryObj.iconName} className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {activeCategoryObj.name} Disposal Protocol
              </h3>
              <p className="text-xs text-slate-500">
                Target Stream: {activeCategoryObj.binColor} · {activeCategoryObj.complianceNote}
              </p>
            </div>
          </div>
          <ol className="space-y-2.5 text-sm text-slate-700 list-decimal pl-5">
            {activeCategoryObj.disposalSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Protocol Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleProtocols.map((protocol) => {
          const cat =
            WASTE_CATEGORIES.find((c) => c.id === protocol.categoryId) ?? WASTE_CATEGORIES[0];
          const isCopied = copiedId === protocol.id;

          return (
            <div
              key={protocol.id}
              className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-forest-900 text-emerald-400 flex items-center justify-center shrink-0">
                      <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        {cat.name}
                      </span>
                      <h3 className="text-base font-bold text-slate-900">{protocol.title}</h3>
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                      protocol.riskTag === 'Critical'
                        ? 'bg-red-50 text-red-700 border border-red-200'
                        : protocol.riskTag === 'High'
                        ? 'bg-orange-50 text-orange-800 border border-orange-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {protocol.riskTag} Risk
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {protocol.binLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    Prep: {protocol.preparationTime}
                  </span>
                </div>

                <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {protocol.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                  <p className="flex items-center gap-1.5 font-semibold text-slate-900">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    Recommended PPE: <span className="font-normal">{protocol.safetyEquipment}</span>
                  </p>
                  <p className="flex items-center gap-1.5 font-semibold text-slate-900">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    Compliance: <span className="font-normal">{protocol.regulatoryStandard}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyChecklist(protocol.id, protocol.title, protocol.steps)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied Protocol Steps
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="w-3.5 h-3.5" />
                      Copy Segregation Checklist
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </PortalLayout>
  );
};
