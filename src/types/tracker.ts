export type TrackerStatus = "active" | "charging" | "offline";

export interface Tracker {
  id: string;
  childName: string;
  deviceSerial: string;
  batteryPercent: number | null;
  status: TrackerStatus;
  lastSeen?: string;
}

export interface AddTrackerFormData {
  deviceSerial: string;
  childName: string;
}