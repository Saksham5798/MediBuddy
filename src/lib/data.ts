import type { Medication, AdherenceData } from "./types";

export const medications: Medication[] = [
  { id: "1", name: "Lisinopril", dosage: "10mg", time: "08:00" },
  { id: "2", name: "Metformin", dosage: "500mg", time: "09:00" },
  { id: "3", name: "Simvastatin", dosage: "20mg", time: "20:00" },
  { id: "4", name: "Amoxicillin", dosage: "250mg", time: "09:30" },
  { id: "5", name: "Amoxicillin", dosage: "250mg", time: "21:30" },
];

// Some logs to simulate that some medications have been taken
export const medicationLogs = [
  { medicationId: "1", timestamp: new Date() },
  { medicationId: "2", timestamp: new Date() },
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
