import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: LucideIcon;
  tone?: 'emerald' | 'dark' | 'sky' | 'amber';
  badge?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  subtext,
  icon: Icon,
  tone = 'emerald',
  badge,
}) => {
  const toneStyles = {
    emerald: {
      card: 'bg-white border-slate-200',
      iconWrap: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      badge: 'bg-emerald-50 text-emerald-700',
      value: 'text-slate-900',
      label: 'text-slate-500',
      sub: 'text-slate-600',
    },
    dark: {
      card: 'bg-forest-900 border-forest-800 text-white',
      iconWrap: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30',
      badge: 'bg-emerald-500/20 text-emerald-200',
      value: 'text-white',
      label: 'text-emerald-200/80',
      sub: 'text-emerald-100/80',
    },
    sky: {
      card: 'bg-white border-slate-200',
      iconWrap: 'bg-sky-50 text-sky-700 border-sky-200',
      badge: 'bg-sky-50 text-sky-700',
      value: 'text-slate-900',
      label: 'text-slate-500',
      sub: 'text-slate-600',
    },
    amber: {
      card: 'bg-white border-slate-200',
      iconWrap: 'bg-amber-50 text-amber-700 border-amber-200',
      badge: 'bg-amber-50 text-amber-700',
      value: 'text-slate-900',
      label: 'text-slate-500',
      sub: 'text-slate-600',
    },
  }[tone];

  return (
    <div className={`rounded-2xl border p-5 shadow-sm hover:shadow-md transition ${toneStyles.card}`}>
      <div className="flex items-start justify-between gap-3">
        <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${toneStyles.iconWrap}`}>
          <Icon className="w-5 h-5" />
        </div>
        {badge && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${toneStyles.badge}`}>
            {badge}
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className={`text-xs font-semibold uppercase tracking-wider ${toneStyles.label}`}>{label}</p>
        <p className={`text-2xl sm:text-3xl font-extrabold mt-1 tracking-tight ${toneStyles.value}`}>{value}</p>
        <p className={`text-xs mt-1.5 ${toneStyles.sub}`}>{subtext}</p>
      </div>
    </div>
  );
};
