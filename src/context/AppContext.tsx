import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_RECYCLING_CENTRES, INITIAL_SCANNED_ITEMS } from '../data/wasteData';
import {
  DropOffBooking,
  RecyclingCentre,
  ScannedWasteItem,
  UserProfileData,
  WasteCategoryId,
} from '../types/waste';

interface AppContextValue {
  user: UserProfileData;
  isAuthenticated: boolean;
  loginUser: (email: string, role?: UserProfileData['role'], name?: string) => void;
  signupUser: (data: {
    fullName: string;
    email: string;
    organization: string;
    role: UserProfileData['role'];
  }) => void;
  logoutUser: () => void;
  updateProfile: (updates: Partial<UserProfileData>) => void;
  scannedItems: ScannedWasteItem[];
  addScannedItem: (item: Omit<ScannedWasteItem, 'id' | 'timestamp'>) => void;
  centres: RecyclingCentre[];
  toggleCentreVerification: (centreId: string) => void;
  bookings: DropOffBooking[];
  addBooking: (booking: Omit<DropOffBooking, 'id' | 'status'>) => void;
  savedIdeaIds: string[];
  toggleSaveIdea: (ideaId: string) => void;
}

const DEFAULT_USER: UserProfileData = {
  id: 'usr-demo-01',
  fullName: 'Aarav Mehta',
  email: 'aarav.mehta@greeninstitute.edu',
  role: 'Campus Coordinator',
  organization: 'National Institute of Sustainable Tech',
  wardOrCampusZone: 'Zone A · Academic & Hostel Precinct',
  phone: '+91 98110 34920',
  monthlyGoalKg: 60,
  notifications: {
    pickupAlerts: true,
    complianceUpdates: true,
    weeklyImpactDigest: false,
  },
};

const STORAGE_KEY = 'sra_platform_state_v1';

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfileData>(DEFAULT_USER);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [scannedItems, setScannedItems] = useState<ScannedWasteItem[]>(INITIAL_SCANNED_ITEMS);
  const [centres, setCentres] = useState<RecyclingCentre[]>(INITIAL_RECYCLING_CENTRES);
  const [bookings, setBookings] = useState<DropOffBooking[]>([
    {
      id: 'bk-1',
      centreId: 'rc-2',
      centreName: 'TerraVolt Authorized E-Waste & Battery Hub',
      categoryId: 'electronic',
      scheduledDate: '2026-12-04',
      estimatedWeightKg: 8.5,
      notes: '12 retired lab keyboards & 4 UPS batteries with taped terminals',
      status: 'Scheduled',
    },
  ]);
  const [savedIdeaIds, setSavedIdeaIds] = useState<string[]>(['wtv-1', 'wtv-3']);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.user) setUser(parsed.user);
      if (typeof parsed.isAuthenticated === 'boolean') setIsAuthenticated(parsed.isAuthenticated);
      if (Array.isArray(parsed.scannedItems)) setScannedItems(parsed.scannedItems);
      if (Array.isArray(parsed.centres)) setCentres(parsed.centres);
      if (Array.isArray(parsed.bookings)) setBookings(parsed.bookings);
      if (Array.isArray(parsed.savedIdeaIds)) setSavedIdeaIds(parsed.savedIdeaIds);
    } catch {
      // Ignore malformed local cache
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          isAuthenticated,
          scannedItems,
          centres,
          bookings,
          savedIdeaIds,
        })
      );
    } catch {
      // Ignore storage quota issues (e.g. large base64 preview)
    }
  }, [user, isAuthenticated, scannedItems, centres, bookings, savedIdeaIds]);

  const loginUser = (email: string, role?: UserProfileData['role'], name?: string) => {
    setUser((prev) => ({
      ...prev,
      email,
      role: role ?? prev.role,
      fullName: name ?? (role === 'Municipal Admin' ? 'Dr. Kavita Rao' : prev.fullName),
      organization:
        role === 'Municipal Admin'
          ? 'Smart City Solid Waste Authority'
          : prev.organization,
    }));
    setIsAuthenticated(true);
  };

  const signupUser = (data: {
    fullName: string;
    email: string;
    organization: string;
    role: UserProfileData['role'];
  }) => {
    setUser((prev) => ({
      ...prev,
      fullName: data.fullName,
      email: data.email,
      organization: data.organization,
      role: data.role,
    }));
    setIsAuthenticated(true);
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
  };

  const updateProfile = (updates: Partial<UserProfileData>) => {
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const addScannedItem = (item: Omit<ScannedWasteItem, 'id' | 'timestamp'>) => {
    const newEntry: ScannedWasteItem = {
      ...item,
      id: `scan-${Date.now()}`,
      timestamp: 'Just now',
    };
    setScannedItems((prev) => [newEntry, ...prev]);
  };

  const toggleCentreVerification = (centreId: string) => {
    setCentres((prev) =>
      prev.map((c) => {
        if (c.id !== centreId) return c;
        const nextVerified = !c.verifiedByAuthority;
        return {
          ...c,
          verifiedByAuthority: nextVerified,
          status: nextVerified ? 'Active' : 'Pending Audit',
        };
      })
    );
  };

  const addBooking = (booking: Omit<DropOffBooking, 'id' | 'status'>) => {
    const newBooking: DropOffBooking = {
      ...booking,
      id: `bk-${Date.now()}`,
      status: 'Scheduled',
    };
    setBookings((prev) => [newBooking, ...prev]);
  };

  const toggleSaveIdea = (ideaId: string) => {
    setSavedIdeaIds((prev) =>
      prev.includes(ideaId) ? prev.filter((id) => id !== ideaId) : [...prev, ideaId]
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated,
        loginUser,
        signupUser,
        logoutUser,
        updateProfile,
        scannedItems,
        addScannedItem,
        centres,
        toggleCentreVerification,
        bookings,
        addBooking,
        savedIdeaIds,
        toggleSaveIdea,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}

export function getDispositionForCategory(
  categoryId: WasteCategoryId
): ScannedWasteItem['disposition'] {
  switch (categoryId) {
    case 'plastic':
    case 'paper':
    case 'construction':
      return 'Recyclable';
    case 'household':
    case 'electronic':
      return 'Reusable';
    case 'food':
    case 'agricultural':
      return 'Compostable';
    default:
      return 'Controlled Disposal';
  }
}
