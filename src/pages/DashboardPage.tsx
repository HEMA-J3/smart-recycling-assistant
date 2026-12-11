import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  Camera,
  Leaf,
  MapPin,
  PackageCheck,
  Recycle,
  RefreshCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { StatCard } from '../components/StatCard';
import { CategoryIcon } from '../components/CategoryIcon';
import { useApp } from '../context/AppContext';
import { WASTE_CATEGORIES } from '../data/wasteData';

export const DashboardPage: React.FC = () => {
  const { user, scannedItems } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [dispositionFilter, setDispositionFilter] = useState<string>('ALL');

  const stats = useMemo(() => {
    const totalCount = scannedItems.length;
    const totalKg = scannedItems.reduce((sum, item) => sum + item.estimatedWeightKg, 0);
    const recyclableItems = scannedItems.filter(
      (i) => i.disposition === 'Recyclable' || i.disposition === 'Compostable'
    );
    const recyclableKg = recyclableItems.reduce((sum, item) => sum + item.estimatedWeightKg, 0);
    const reusableItems = scannedItems.filter((i) => i.disposition === 'Reusable');
    const reusableKg = reusableItems.reduce((sum, item) => sum + item.estimatedWeightKg, 0);
    const co2AvoidedKg = scannedItems.reduce((sum, item) => sum + item.co2AvoidedKg, 0);
    const goalProgressPct = Math.min(100, Math.round((totalKg / Math.max(1, user.monthlyGoalKg)) * 100));

    return {
      totalCount,
      totalKg,
      recyclableCount: recyclableItems.length,
      recyclableKg,
      reusableCount: reusableItems.length,
      reusableKg,
      co2AvoidedKg,
      goalProgressPct,
    };
  }, [scannedItems, user.monthlyGoalKg]);

  const filteredItems = useMemo(() => {
    return scannedItems.filter((item) => {
      const matchesDisposition =
        dispositionFilter === 'ALL' || item.disposition === dispositionFilter;
      const matchesQuery =
        item.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.locationZone.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDisposition && matchesQuery;
    });
  }, [scannedItems, searchQuery, dispositionFilter]);

  const getCategory = (categoryId: string) =>
    WASTE_CATEGORIES.find((c) => c.id === categoryId) ?? WASTE_CATEGORIES[0];

  const dispositionBadge = (disposition: string) => {
    switch (disposition) {
      case 'Recyclable':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Reusable':
        return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'Compostable':
        return 'bg-lime-50 text-lime-700 border-lime-200';
      default:
        return 'bg-amber-50 text-amber-800 border-amber-200';
    }
  };

  return (
    <PortalLayout
      title="User Dashboard"
      subtitle={`Welcome back, ${user.fullName} · ${user.organization}`}
      actions={
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
            Sample Data + Live Session Logs
          </span>
          <Link
            to="/scanner"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition"
          >
            <Camera className="w-4 h-4" />
            New Waste Scan
          </Link>
        </div>
      }
    >
      {/* Required Dashboard Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          label="Waste Items Scanned"
          value={`${stats.totalCount} items`}
          subtext={`${stats.totalKg.toFixed(1)} kg logged across active zones`}
          icon={PackageCheck}
          tone="dark"
          badge="Active Log"
        />
        <StatCard
          label="Recyclable Items"
          value={`${stats.recyclableCount} items`}
          subtext={`${stats.recyclableKg.toFixed(1)} kg routed to recycling or compost`}
          icon={Recycle}
          tone="emerald"
          badge="Diverted"
        />
        <StatCard
          label="Reusable Items"
          value={`${stats.reusableCount} items`}
          subtext={`${stats.reusableKg.toFixed(1)} kg flagged for repair or reuse`}
          icon={RefreshCw}
          tone="sky"
          badge="Circular Reuse"
        />
        <StatCard
          label="Environmental Statistics"
          value={`${stats.co2AvoidedKg.toFixed(1)} kg CO₂e`}
          subtext={`Estimated emissions avoided · ${stats.goalProgressPct}% of ${user.monthlyGoalKg} kg monthly goal`}
          icon={Leaf}
          tone="emerald"
          badge="Sample Estimate"
        />
      </div>

      {/* Environmental Impact Progress + Quick Navigation Cards */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Environmental Impact &amp; Monthly Target</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Diversion progress toward your {user.monthlyGoalKg} kg sustainable handling target
              </p>
            </div>
            <span className="text-sm font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {stats.goalProgressPct}% Achieved
            </span>
          </div>

          <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-forest-800 to-emerald-500 transition-all duration-500"
              style={{ width: `${stats.goalProgressPct}%` }}
            />
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500">Landfill Diverted</p>
              <p className="text-lg font-bold text-slate-900">
                {(stats.recyclableKg + stats.reusableKg).toFixed(1)} kg
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Estimated Water Saved</p>
              <p className="text-lg font-bold text-slate-900">
                {Math.round((stats.recyclableKg + stats.reusableKg) * 18)} L
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Active Zone</p>
              <p className="text-sm font-semibold text-emerald-800 truncate">{user.wardOrCampusZone}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-forest-950 text-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Quick Actions
            </p>
            <h2 className="text-lg font-bold mt-1">Continue Your Waste Workflow</h2>
            <p className="text-xs text-slate-300 mt-1">
              Jump directly to classification rules, authorized drop-off centres, or circular value ideas.
            </p>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link
              to="/disposal-guide"
              className="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                Disposal Guide
              </span>
              <ArrowUpRight className="w-4 h-4 text-emerald-300" />
            </Link>
            <Link
              to="/recycling-centres"
              className="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
            >
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Nearby Centres
              </span>
              <ArrowUpRight className="w-4 h-4 text-emerald-300" />
            </Link>
            <Link
              to="/waste-to-value"
              className="flex items-center justify-between p-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Waste-to-Value
              </span>
              <ArrowUpRight className="w-4 h-4 text-emerald-300" />
            </Link>
            <Link
              to="/categories"
              className="flex items-center justify-between p-3 rounded-xl bg-emerald-500 text-forest-950 hover:bg-emerald-400 text-xs font-bold transition"
            >
              <span>11 Categories</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recently Scanned Items */}
      <div className="mt-6 rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-slate-900">Disposal History &amp; Scanned Items</h2>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                Sample Data
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Pre-populated sample entries plus any items you capture via the AI Scanner interface.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search item or zone..."
                className="pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <select
              value={dispositionFilter}
              onChange={(e) => setDispositionFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="ALL">All Dispositions</option>
              <option value="Recyclable">Recyclable</option>
              <option value="Reusable">Reusable</option>
              <option value="Compostable">Compostable</option>
              <option value="Controlled Disposal">Controlled Disposal</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">Item &amp; Location</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Disposition</th>
                <th className="py-3.5 px-4">Weight</th>
                <th className="py-3.5 px-4">CO₂ Avoided</th>
                <th className="py-3.5 px-4">Mode / Logged</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredItems.map((item) => {
                const cat = getCategory(item.categoryId);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        {item.imagePreviewUrl ? (
                          <img
                            src={item.imagePreviewUrl}
                            alt={item.itemName}
                            className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                            <CategoryIcon name={cat.iconName} className="w-5 h-5" />
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-slate-900">{item.itemName}</p>
                          <p className="text-xs text-slate-500">{item.locationZone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-medium text-slate-700">{cat.name}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold border ${dispositionBadge(
                          item.disposition
                        )}`}
                      >
                        {item.disposition}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">
                      {item.estimatedWeightKg.toFixed(1)} kg
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-emerald-700">
                      {item.co2AvoidedKg.toFixed(1)} kg
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-xs font-medium text-slate-700">{item.timestamp}</p>
                      <p className="text-[11px] text-slate-400">{item.classificationMode}</p>
                    </td>
                  </tr>
                );
              })}
              {filteredItems.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-slate-500">
                    No matching waste log items found. Try adjusting your search filter or{' '}
                    <Link to="/scanner" className="text-emerald-700 font-semibold underline">
                      capture a new item
                    </Link>
                    .
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </PortalLayout>
  );
};
