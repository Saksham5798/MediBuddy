export type Medication = {
  id: string;
  name: string;
  dosage: string;
  time: string; // "HH:mm" format
  frequency: string;
  quantity: number;
  refillReminder: number;
};

export type MedicationLog = {
  medicationId: string;
  timestamp: Date;
};

export type AdherenceData = {
  day: string;
  adherence: number;
};

export type ScheduleStatus = "pending" | "taken" | "skipped";

export type ScheduleItem = Medication & {
  status: ScheduleStatus;
};
