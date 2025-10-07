import { AddMedicationDialog } from "@/components/dashboard/add-medication-dialog";
import { AdherenceTracker } from "@/components/dashboard/adherence-tracker";
import { MedicationSchedule } from "@/components/dashboard/medication-schedule";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { UpcomingReminders } from "@/components/dashboard/upcoming-reminders";
import { Button } from "@/components/ui/button";
import { CalendarPlus } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
          Dashboard
        </h1>
        <div className="flex items-center gap-2">
          <AddMedicationDialog>
            <Button>
              <CalendarPlus className="mr-2 h-4 w-4" />
              Add Medication
            </Button>
          </AddMedicationDialog>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        <div className="col-span-1 flex flex-col gap-6 lg:col-span-2">
          <MedicationSchedule />
        </div>
        <div className="col-span-1 flex flex-col gap-6">
          <AdherenceTracker />
          <UpcomingReminders />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6">
        <ProgressChart />
      </div>
    </div>
  );
}
