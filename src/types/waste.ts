export type WasteCategoryId =
  | 'household'
  | 'plastic'
  | 'paper'
  | 'food'
  | 'sanitary'
  | 'electronic'
  | 'medical'
  | 'industrial'
  | 'agricultural'
  | 'construction'
  | 'hazardous';

export type HazardLevel = 'Low' | 'Moderate' | 'High' | 'Critical';

export type RecyclabilityStatus =
  | 'Highly Recyclable'
  | 'Compostable / Bio-Convertible'
  | 'Reusable / Refurbishable'
  | 'Specialized Recovery'
  | 'Controlled Disposal Only';

export interface WasteCategory {
  id: WasteCategoryId;
  name: string;
  shortName: string;
  streamCode: string;
  binColor: string;
  binBadgeClass: string;
  hazardLevel: HazardLevel;
  recyclability: RecyclabilityStatus;
  recoveryRatePct: number;
  description: string;
  commonExamples: string[];
  disposalSteps: string[];
  doList: string[];
  dontList: string[];
  complianceNote: string;
  valuePotential: string;
  iconName:
    | 'Home'
    | 'Milk'
    | 'FileText'
    | 'Utensils'
    | 'ShieldAlert'
    | 'Cpu'
    | 'Stethoscope'
    | 'Factory'
    | 'Sprout'
    | 'HardHat'
    | 'AlertTriangle';
}

export interface DisposalProtocol {
  id: string;
  categoryId: WasteCategoryId;
  title: string;
  binLabel: string;
  preparationTime: string;
  riskTag: HazardLevel;
  steps: string[];
  safetyEquipment: string;
  regulatoryStandard: string;
}

export interface RecyclingCentre {
  id: string;
  name: string;
  facilityType: 'Municipal MRF' | 'E-Waste Authorized Recycler' | 'Bio-Compost Plant' | 'Hazardous & Medical Facility' | 'Campus Eco-Hub';
  zone: string;
  address: string;
  distanceKm: number;
  openHours: string;
  isOpenNow: boolean;
  phone: string;
  acceptedCategories: WasteCategoryId[];
  verifiedByAuthority: boolean;
  rating: number;
  status: 'Active' | 'Pending Audit' | 'High Capacity';
}

export interface WasteToValueIdea {
  id: string;
  title: string;
  categoryId: WasteCategoryId;
  scale: 'Household' | 'Campus' | 'Municipal' | 'Industrial';
  estimatedValue: string;
  co2SavedPerTonKg: number;
  summary: string;
  requirements: string[];
  outputProduct: string;
}

export interface ScannedWasteItem {
  id: string;
  itemName: string;
  categoryId: WasteCategoryId;
  classificationMode: 'Manual Log (Phase 1)' | 'Campus Audit Entry';
  disposition: 'Recyclable' | 'Reusable' | 'Compostable' | 'Controlled Disposal';
  estimatedWeightKg: number;
  co2AvoidedKg: number;
  timestamp: string;
  locationZone: string;
  imagePreviewUrl?: string;
  imageMetadata?: {
    fileName: string;
    dimensions: string;
    sizeLabel: string;
  };
}

export interface DropOffBooking {
  id: string;
  centreId: string;
  centreName: string;
  categoryId: WasteCategoryId;
  scheduledDate: string;
  estimatedWeightKg: number;
  notes: string;
  status: 'Scheduled' | 'Completed';
}

export interface UserProfileData {
  id: string;
  fullName: string;
  email: string;
  role: 'Student / Citizen' | 'Campus Coordinator' | 'Municipal Admin';
  organization: string;
  wardOrCampusZone: string;
  phone: string;
  monthlyGoalKg: number;
  notifications: {
    pickupAlerts: boolean;
    complianceUpdates: boolean;
    weeklyImpactDigest: boolean;
  };
}
