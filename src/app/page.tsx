"use client";

import { AddMedicationDialog } from "@/components/dashboard/add-medication-dialog";
import { AdherenceTracker } from "@/components/dashboard/adherence-tracker";
import { MedicationSchedule } from "@/components/dashboard/medication-schedule";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { UpcomingReminders } from "@/components/dashboard/upcoming-reminders";
import { Button } from "@/components/ui/button";
import { medicationLogs } from "@/lib/data";
import { useMedicationStore } from "@/lib/store";
import { ScheduleItem, ScheduleStatus } from "@/lib/types";
import { CalendarPlus } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const { medications, addMedication } = useMedicationStore();
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    // Simulate fetching and merging data
    const today = new Date().toDateString();
    const initialSchedule = medications
      .map((med) => {
        const log = medicationLogs.find(
          (log) =>
            log.medicationId === med.id &&
            new Date(log.timestamp).toDateString() === today
        );
        return {
          ...med,
          status: (log ? log.status : "pending") as ScheduleStatus,
        };
      })
      .sort((a, b) => a.time.localeCompare(b.time));
    setSchedule(initialSchedule);
  }, [medications]);

  const handleUpdateStatus = (id: string, status: ScheduleStatus) => {
    setSchedule((currentSchedule) =>
      currentSchedule.map((med) => (med.id === id ? { ...med, status } : med))
    );
    // In a real app, you'd also post this to a server
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
          Dashboard
        </h1>
        <div className="flex items-center gap-2">
          <AddMedicationDialog onAddMedication={addMedication}>
            <Button>
              <CalendarPlus className="mr-2 h-4 w-4" />
              Add Medication
            </Button>
          </AddMedicationDialog>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        <div className="col-span-1 flex flex-col gap-6 lg:col-span-2">
          <MedicationSchedule
            schedule={schedule}
            onUpdateStatus={handleUpdateStatus}
          />
        </div>
        <div className="col-span-1 flex flex-col gap-6">
          <AdherenceTracker schedule={schedule} />
          <UpcomingReminders />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6">
        <ProgressChart />
      </div>
    </div>
  );
}
