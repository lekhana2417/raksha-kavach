export interface Gear {
  id: string;
  name: string;
  description: string;
  safetyReport: string;
  icon: string;
}

export interface Task {
  id: string;
  name: string;
  description: string;
  mandatoryGear: string[]; // List of Gear IDs
  proceduralChecks: string[]; // List of procedural safety checks
  riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
  potentialInjuries: string[];
  icon?: string;
}

export interface UserProfile {
  uid: string;
  displayName: string | null;
  safetyScore: number;
  totalSafeDays: number;
  lastSafeDay: string | null;
}

export interface Incident {
  id?: string;
  reporterId: string;
  reporterName?: string;
  taskType: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High';
  timestamp: Date;
  imageUrl?: string;
  icon?: string;
}
