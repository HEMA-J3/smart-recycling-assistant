import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Search,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { useApp } from '../context/AppContext';
import { WASTE_CATEGORIES } from '../data/wasteData';
import { RecyclingCentre, WasteCategoryId } from '../types/waste';

export const RecyclingCentresPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { centres, bookings, addBooking } = useApp();

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<WasteCategoryId | 'ALL'>('ALL');
  const [openOnly, setOpenOnly] = useState(false);

  const [bookingCentre, setBookingCentre] = useState<RecyclingCentre | null>(null);
  const [bookingCat, setBookingCat] = useState<WasteCategoryId>('plastic');
  const [bookingDate, setBookingDate] = useState(() =>
    new Date(Date.now() + 86400000).toISOString().slice(0, 10)
  );
  const [bookingWeight, setBookingWeight] = useState('5.0');
  const [bookingNotes, setBookingNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category') as WasteCategoryId | null;
    if (cat && WASTE_CATEGORIES.some((w) => w.id === cat)) {
      setCategoryFilter(cat);
    }
  }, [searchParams]);

  const filteredCentres = useMemo(() => {
    return centres.filter((c) => {
      const matchesOpen = !openOnly || c.isOpenNow;
      const matchesCat =
        categoryFilter === 'ALL' || c.acceptedCategories.includes(categoryFilter);
      const q = query.toLowerCase();
      const matchesQuery =
        c.name.toLowerCase().includes(q) ||
        c.zone.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.facilityType.toLowerCase().includes(q);
      return matchesOpen && matchesCat && matchesQuery;
    });
  }, [centres, query, categoryFilter, openOnly]);

  const getCategoryName = (id: WasteCategoryId) =>
    WASTE_CATEGORIES.find((c) => c.id === id)?.shortName ?? id;

  const openBookingModal = (centre: RecyclingCentre) => {
    setBookingCentre(centre);
    setBookingCat(centre.acceptedCategories[0] ?? 'plastic');
    setBookingNotes('');
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingCentre) return;
    addBooking({
      centreId: bookingCentre.id,
      centreName: bookingCentre.name,
      categoryId: bookingCat,
      scheduledDate: bookingDate,
      estimatedWeightKg: Math.max(0.5, parseFloat(bookingWeight) || 2),
      notes: bookingNotes.trim() || 'Segregated batch drop-off',
    });
    setBookingSuccess(`Drop-off scheduled at ${bookingCentre.name} for ${bookingDate}.`);
    setBookingCentre(null);
    setTimeout(() => setBookingSuccess(''), 4500);
  };

  return (
    <PortalLayout
      title="Nearby Disposal Centres"
      subtitle="Locate authorized Material Recovery Facilities, e-waste recyclers, bio-compost plants, and hazardous disposal hubs."
      actions={
        <span className="px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
          Sample Directory Data
        </span>
      }
    >
      {bookingSuccess && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center gap-2.5 text-sm font-medium">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{bookingSuccess}</span>
        </div>
      )}

      {/* Search & Filters */}
      <div className="mb-6 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search centre name, zone, or facility type..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as WasteCategoryId | 'ALL')}
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="ALL">All Accepted Waste Streams</option>
            {WASTE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer bg-slate-50">
            <input
              type="checkbox"
              checked={openOnly}
              onChange={(e) => setOpenOnly(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500"
            />
            Open Now Only
          </label>
        </div>
      </div>

      {/* Centres Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCentres.map((centre) => (
          <div
            key={centre.id}
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:border-emerald-300 transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    {centre.facilityType}
                  </span>
                  <h2 className="text-lg font-bold text-slate-900 mt-0.5">{centre.name}</h2>
                </div>
                {centre.verifiedByAuthority ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800 shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800 shrink-0">
                    Pending Audit
                  </span>
                )}
              </div>

              <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {centre.address} · <strong className="text-slate-800">{centre.distanceKm} km</strong>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{centre.openHours}</span>
                  <span
                    className={`ml-1 font-bold ${
                      centre.isOpenNow ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    ({centre.isOpenNow ? 'Open Now' : 'Closed'})
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{centre.phone}</span>
                  <span className="ml-auto inline-flex items-center gap-1 text-amber-600 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {centre.rating}
                  </span>
                </p>
              </div>

              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Accepted Streams
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {centre.acceptedCategories.map((catId) => (
                    <span
                      key={catId}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-medium text-slate-700"
                    >
                      {getCategoryName(catId)}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => openBookingModal(centre)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
              >
                <CalendarCheck className="w-4 h-4" />
                Schedule Drop-Off
              </button>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${centre.name} ${centre.address}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
              >
                <Navigation className="w-3.5 h-3.5 text-emerald-700" />
                Directions
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Scheduled Drop-Offs Summary */}
      <div className="mt-8 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-1">Your Scheduled Drop-Offs</h3>
        <p className="text-xs text-slate-500 mb-4">
          Active handovers registered with authorized collection centres
        </p>

        {bookings.length === 0 ? (
          <p className="text-sm text-slate-500 py-4">No drop-offs scheduled yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {bookings.map((bk) => (
              <div
                key={bk.id}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{bk.centreName}</p>
                  <p className="text-xs text-emerald-800 font-semibold mt-0.5">
                    {getCategoryName(bk.categoryId)} · {bk.estimatedWeightKg} kg · {bk.scheduledDate}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{bk.notes}</p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 shrink-0">
                  {bk.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Drop-Off Booking Modal */}
      {bookingCentre && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Schedule Material Drop-Off
                </p>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">{bookingCentre.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setBookingCentre(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Accepted Waste Category
                </label>
                <select
                  value={bookingCat}
                  onChange={(e) => setBookingCat(e.target.value as WasteCategoryId)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                >
                  {bookingCentre.acceptedCategories.map((catId) => (
                    <option key={catId} value={catId}>
                      {getCategoryName(catId)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Drop-Off Date
                  </label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Est. Weight (kg)
                  </label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={bookingWeight}
                    onChange={(e) => setBookingWeight(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Batch Notes
                </label>
                <textarea
                  rows={2}
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  placeholder="Describe packaging, contamination status, or asset tags..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setBookingCentre(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PortalLayout>
  );
};
