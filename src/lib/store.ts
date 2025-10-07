import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Medication } from '@/lib/types';
import { medications as initialMedications } from '@/lib/data';

type MedicationState = {
  medications: Medication[];
  addMedication: (newMed: Omit<Medication, 'id'>) => void;
  deleteMedication: (id: string) => void;
};

export const useMedicationStore = create<MedicationState>()(
  persist(
    (set) => ({
      medications: initialMedications,
      addMedication: (newMed) =>
        set((state) => {
          const newMedicationWithId = { ...newMed, id: Date.now().toString() };
          const sortedMedications = [...state.medications, newMedicationWithId].sort((a, b) =>
            a.name.localeCompare(b.name)
          );
          return { medications: sortedMedications };
        }),
      deleteMedication: (id) =>
        set((state) => ({
          medications: state.medications.filter((med) => med.id !== id),
        })),
    }),
    {
      name: 'medication-storage', 
      storage: createJSONStorage(() => localStorage),
    }
  )
);
