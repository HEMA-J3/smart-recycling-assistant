import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, CheckCircle2, LogOut, Save, Shield, Sparkles, Target, User } from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { useApp } from '../context/AppContext';
import { WASTE_TO_VALUE_IDEAS } from '../data/wasteData';
import { UserProfileData } from '../types/waste';

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateProfile, savedIdeaIds, toggleSaveIdea, logoutUser } = useApp();

  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [organization, setOrganization] = useState(user.organization);
  const [wardOrCampusZone, setWardOrCampusZone] = useState(user.wardOrCampusZone);
  const [phone, setPhone] = useState(user.phone);
  const [role, setRole] = useState<UserProfileData['role']>(user.role);
  const [monthlyGoalKg, setMonthlyGoalKg] = useState(user.monthlyGoalKg);
  const [notifications, setNotifications] = useState(user.notifications);
  const [savedBanner, setSavedBanner] = useState(false);

  const savedIdeas = WASTE_TO_VALUE_IDEAS.filter((idea) => savedIdeaIds.includes(idea.id));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName,
      email,
      organization,
      wardOrCampusZone,
      phone,
      role,
      monthlyGoalKg: Number(monthlyGoalKg) || 50,
      notifications,
    });
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <PortalLayout
      title="User Profile & Preferences"
      subtitle="Manage your institutional identity, sustainability targets, and saved circular initiatives."
    >
      {savedBanner && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          Profile settings and monthly sustainability goal updated successfully.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Profile Form */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-8 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm space-y-6"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-forest-900 text-emerald-300 flex items-center justify-center font-bold text-lg">
              {fullName
                .split(' ')
                .map((p) => p[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Account &amp; Jurisdiction Details</h2>
              <p className="text-xs text-slate-500">ID: {user.id}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Organization / University / ULB
              </label>
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Zone / Campus Ward
              </label>
              <input
                type="text"
                value={wardOrCampusZone}
                onChange={(e) => setWardOrCampusZone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Contact Phone
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserProfileData['role'])}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="Student / Citizen">Student / Citizen</option>
                <option value="Campus Coordinator">Campus Coordinator</option>
                <option value="Municipal Admin">Municipal Admin</option>
              </select>
            </div>
          </div>

          {/* Goal & Notifications */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Target className="w-4 h-4 text-emerald-600" />
              Monthly Waste Diversion Target (kg)
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={10}
                max={250}
                step={5}
                value={monthlyGoalKg}
                onChange={(e) => setMonthlyGoalKg(Number(e.target.value))}
                className="flex-1 accent-emerald-600"
              />
              <span className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-sm font-bold text-emerald-800 w-24 text-center">
                {monthlyGoalKg} kg
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Bell className="w-4 h-4 text-emerald-600" />
              Notification Preferences
            </div>
            {[
              {
                key: 'pickupAlerts' as const,
                label: 'Scheduled recycling drop-off & pickup reminders',
              },
              {
                key: 'complianceUpdates' as const,
                label: 'Municipal & biomedical compliance advisory updates',
              },
              {
                key: 'weeklyImpactDigest' as const,
                label: 'Weekly campus/ward CO₂ diversion summary digest',
              },
            ].map((pref) => (
              <label key={pref.key} className="flex items-center gap-3 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications[pref.key]}
                  onChange={(e) =>
                    setNotifications((prev) => ({
                      ...prev,
                      [pref.key]: e.target.checked,
                    }))
                  }
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>{pref.label}</span>
              </label>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                logoutUser();
                navigate('/login');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-sm font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition"
            >
              <Save className="w-4 h-4" />
              Save Profile Changes
            </button>
          </div>
        </form>

        {/* Right Side: Saved Ideas & Access */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl bg-forest-950 text-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Shield className="w-4 h-4" />
              Role &amp; Access Summary
            </div>
            <p className="text-lg font-bold mt-2">{role}</p>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              You have full access to waste logging, compliance guides, centre bookings, and
              authority demonstration dashboards.
            </p>
            <div className="mt-4 flex gap-2">
              <Link
                to="/dashboard"
                className="flex-1 text-center py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold transition"
              >
                Dashboard
              </Link>
              <Link
                to="/admin"
                className="flex-1 text-center py-2 rounded-xl bg-emerald-500 text-forest-950 hover:bg-emerald-400 text-xs font-bold transition"
              >
                Admin Panel
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-slate-900">Saved Waste-to-Value Ideas</h3>
              </div>
              <Link to="/waste-to-value" className="text-xs font-semibold text-emerald-700 hover:underline">
                Browse all
              </Link>
            </div>

            {savedIdeas.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                No circular initiatives bookmarked yet. Explore Waste-to-Value Suggestions to save ideas.
              </p>
            ) : (
              <div className="space-y-3">
                {savedIdeas.map((idea) => (
                  <div
                    key={idea.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900">{idea.title}</p>
                      <p className="text-[11px] text-emerald-700 font-medium mt-0.5">{idea.estimatedValue}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveIdea(idea.id)}
                      className="text-[11px] font-semibold text-slate-500 hover:text-red-600 shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-slate-100 border border-slate-200 p-5 text-xs text-slate-600 flex items-start gap-2.5">
            <User className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
            <span>
              Profile changes are persisted locally in your browser so your demonstration session remains
              intact across page refreshes.
            </span>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
};
