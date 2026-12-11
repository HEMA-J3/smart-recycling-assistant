import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { StatCard } from '../components/StatCard';
import { useApp } from '../context/AppContext';
import { WASTE_CATEGORIES } from '../data/wasteData';

export const AdminDashboardPage: React.FC = () => {
  const { scannedItems, centres, toggleCentreVerification, bookings } = useApp();

  const metrics = useMemo(() => {
    const totalWeight = scannedItems.reduce((sum, i) => sum + i.estimatedWeightKg, 0);
    const divertedWeight = scannedItems
      .filter((i) => i.disposition !== 'Controlled Disposal')
      .reduce((sum, i) => sum + i.estimatedWeightKg, 0);
    const diversionPct = totalWeight > 0 ? Math.round((divertedWeight / totalWeight) * 100) : 0;
    const verifiedCount = centres.filter((c) => c.verifiedByAuthority).length;
    const pendingAudits = centres.length - verifiedCount;
    const totalCo2 = scannedItems.reduce((sum, i) => sum + i.co2AvoidedKg, 0);

    const streamDistribution = WASTE_CATEGORIES.map((cat) => {
      const catWeight = scannedItems
        .filter((i) => i.categoryId === cat.id)
        .reduce((sum, i) => sum + i.estimatedWeightKg, 0);
      return {
        id: cat.id,
        name: cat.shortName,
        weight: catWeight,
        pct: totalWeight > 0 ? Math.round((catWeight / totalWeight) * 100) : 0,
      };
    }).sort((a, b) => b.weight - a.weight);

    return {
      totalWeight,
      diversionPct,
      verifiedCount,
      pendingAudits,
      totalCo2,
      streamDistribution,
    };
  }, [scannedItems, centres]);

  return (
    <PortalLayout
      title="Admin & Authority Dashboard"
      subtitle="Institutional governance, recycling facility verification, and Phase 1/Phase 2 system oversight."
      actions={
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
            Sample Audit Telemetry
          </span>
          <Link
            to="/recycling-centres"
            className="px-4 py-2 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold transition"
          >
            View Public Directory
          </Link>
        </div>
      }
    >
      {/* Authority KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="Institutional Diversion Rate"
          value={`${metrics.diversionPct}%`}
          subtext={`${metrics.totalWeight.toFixed(1)} kg total audited mass across streams`}
          icon={Activity}
          tone="dark"
          badge="Governance KPI"
        />
        <StatCard
          label="Verified Recycling Facilities"
          value={`${metrics.verifiedCount} / ${centres.length}`}
          subtext={`${metrics.pendingAudits} facility pending compliance audit`}
          icon={Building2}
          tone="emerald"
          badge="Registry"
        />
        <StatCard
          label="Cumulative CO₂e Avoided"
          value={`${metrics.totalCo2.toFixed(1)} kg`}
          subtext={`${bookings.length} scheduled drop-off manifests active`}
          icon={ShieldCheck}
          tone="sky"
          badge="Impact Audit"
        />
        <StatCard
          label="Universal Categories Active"
          value="11 Streams"
          subtext="Household to Biomedical & Hazardous rules enforced"
          icon={Layers}
          tone="amber"
          badge="Standardized"
        />
      </div>

      {/* Stream Breakdown + AI Pipeline Readiness */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Waste Stream Mass Breakdown</h2>
              <p className="text-xs text-slate-500">
                Computed live from logged items across all 11 Universal Waste Categories
              </p>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              Live Rollup
            </span>
          </div>

          <div className="space-y-3">
            {metrics.streamDistribution.slice(0, 7).map((row) => (
              <div key={row.id}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-800">{row.name}</span>
                  <span className="text-slate-600">
                    {row.weight.toFixed(1)} kg ({row.pct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-600"
                    style={{ width: `${Math.max(row.weight > 0 ? 4 : 0, row.pct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-forest-950 text-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            Platform Deployment Roadmap
          </div>
          <h2 className="text-lg font-bold">Phase 1 Frontend &amp; Phase 2 AI Readiness</h2>

          <div className="space-y-3 text-xs">
            {[
              {
                name: 'React + TypeScript + Tailwind Frontend',
                status: 'Operational',
                ok: true,
              },
              {
                name: 'Live Camera & Image Upload Pipeline',
                status: 'Operational',
                ok: true,
              },
              {
                name: '11-Category Taxonomy & Disposal Protocols',
                status: 'Operational',
                ok: true,
              },
              {
                name: 'Automated Computer Vision Inference API',
                status: 'Scheduled (Phase 2)',
                ok: false,
              },
            ].map((mod) => (
              <div
                key={mod.name}
                className="p-3 rounded-xl bg-white/5 border border-emerald-800/60 flex items-center justify-between gap-2"
              >
                <span className="font-medium text-slate-100">{mod.name}</span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold shrink-0 ${
                    mod.ok
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {mod.ok ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <AlertTriangle className="w-3 h-3" />
                  )}
                  {mod.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Facility Audit & Compliance Management Table */}
      <div className="mt-6 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recycling Centre Verification &amp; Audit Control
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Authority officials can approve or place facilities under compliance review in real time.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">Facility Name</th>
                <th className="py-3.5 px-4">Type &amp; Zone</th>
                <th className="py-3.5 px-4">Accepted Streams</th>
                <th className="py-3.5 px-4">Audit Status</th>
                <th className="py-3.5 px-5 text-right">Authority Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {centres.map((centre) => (
                <tr key={centre.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-4 px-5">
                    <p className="font-semibold text-slate-900">{centre.name}</p>
                    <p className="text-xs text-slate-500">{centre.address}</p>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-xs font-semibold text-slate-800">{centre.facilityType}</p>
                    <p className="text-xs text-slate-500">{centre.zone}</p>
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-600">
                    {centre.acceptedCategories.length} categories
                  </td>
                  <td className="py-4 px-4">
                    {centre.verifiedByAuthority ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Pending Audit
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      type="button"
                      onClick={() => toggleCentreVerification(centre.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                        centre.verifiedByAuthority
                          ? 'border border-slate-300 text-slate-700 hover:bg-slate-100'
                          : 'bg-emerald-600 text-white hover:bg-emerald-700'
                      }`}
                    >
                      {centre.verifiedByAuthority ? 'Flag for Audit' : 'Approve Facility'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PortalLayout>
  );
};
