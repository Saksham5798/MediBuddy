export type Medication = {
  id: string;
  name: string;
  dosage: string;
  time: string; // "HH:mm" format
};

export type MedicationLog = {
  medicationId: string;
  timestamp: Date;
};

export type AdherenceData = {
  day: string;
  adherence: number;
};

export type ScheduleItem = Medication & {
  taken: boolean;
};
