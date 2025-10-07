export type Medication = {
  id: string;
  name: string;
  dosage: string;
  time: string; // "HH:mm" format
  frequency: string;
  quantity: number;
  refillReminder: number;
  days?: string[]; // For weekly frequency
  day?: number; // For monthly frequency
};

export type MedicationLog = {
  logId: string;
  medicationId: string;
  timestamp: string; // ISO 8601 string
  status: "taken" | "skipped";
};

export type AdherenceData = {
  day: string;
  adherence: number;
};

export type ScheduleStatus = "pending" | "taken" | "skipped";

export type ScheduleItem = Medication & {
  status: ScheduleStatus;
};