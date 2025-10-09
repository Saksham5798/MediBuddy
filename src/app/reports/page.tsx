"use client"

import { ProgressChart } from "@/components/dashboard/progress-chart";
import { DailyAdherenceChart } from "@/components/reports/daily-adherence-chart";
import { AddPrescriptionDialog } from "@/components/reports/add-prescription-dialog";
import { Button } from "@/components/ui/button";
import { FilePlus2 } from "lucide-react";
import { PrescriptionList } from "@/components/reports/prescription-list";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
       <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
         <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
           Reports
         </h1>
         <AddPrescriptionDialog>
            <Button>
              <FilePlus2 className="mr-2 h-4 w-4" />
              Add Prescription
            </Button>
          </AddPrescriptionDialog>
       </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ProgressChart />
        </div>
        <div className="lg:col-span-2">
          <DailyAdherenceChart />
        </div>
      </div>
      <div>
        <PrescriptionList />
      </div>
    </div>
  );
}

