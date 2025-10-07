import type { Medication, AdherenceData, MedicationLog } from "./types";

export const medications: Medication[] = [
  { id: "1", name: "Lisinopril", dosage: "10mg", time: "08:00", frequency: "daily", quantity: 30, refillReminder: 7 },
  { id: "2", name: "Metformin", dosage: "500mg", time: "09:00", frequency: "daily", quantity: 60, refillReminder: 10 },
  { id: "3", name: "Simvastatin", dosage: "20mg", time: "20:00", frequency: "daily", quantity: 30, refillReminder: 5 },
  { id: "4", name: "Amoxicillin", dosage: "250mg", time: "09:30", frequency: "twice_daily", quantity: 20, refillReminder: 5 },
  { id: "5", name: "Amoxicillin", dosage: "250mg", time: "21:30", frequency: "twice_daily", quantity: 20, refillReminder: 5 },
];

const today = new Date();
const yesterday = new Date();
yesterday.setDate(today.getDate() - 1);
const twoDaysAgo = new Date();
twoDaysAgo.setDate(today.getDate() - 2);

// Some logs to simulate that some medications have been taken or skipped
export const medicationLogs: MedicationLog[] = [
  { logId: "log1", medicationId: "1", timestamp: today.toISOString(), status: 'taken' },
  { logId: "log2", medicationId: "2", timestamp: today.toISOString(), status: 'taken' },
  { logId: "log3", medicationId: "1", timestamp: yesterday.toISOString(), status: 'taken' },
  { logId: "log4", medicationId: "2", timestamp: yesterday.toISOString(), status: 'skipped' },
  { logId: "log5", medicationId: "3", timestamp: yesterday.toISOString(), status: 'taken' },
  { logId: "log6", medicationId: "1", timestamp: twoDaysAgo.toISOString(), status: 'taken' },
  { logId: "log7", medicationId: "2", timestamp: twoDaysAgo.toISOString(), status: 'taken' },
  { logId: "log8", medicationId: "3", timestamp: twoDaysAgo.toISOString(), status: 'taken' },

];

export const adherenceHistory: AdherenceData[] = [
  { day: "Mon", adherence: 90 },
  { day: "Tue", adherence: 80 },
  { day: "Wed", adherence: 100 },
  { day: "Thu", adherence: 75 },
  { day: "Fri", adherence: 95 },
  { day: "Sat", adherence: 85 },
  { day: "Sun", adherence: 100 },
];