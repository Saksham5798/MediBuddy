"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle, Pill, XCircle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { medications, medicationLogs } from "@/lib/data";
import type { ScheduleItem, ScheduleStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MedicationSchedule() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    // Simulate fetching and merging data
    const today = new Date().toDateString();
    const initialSchedule = medications.map((med) => {
      const log = medicationLogs.find(
        (log) =>
          log.medicationId === med.id &&
          new Date(log.timestamp).toDateString() === today
      );
      return {
        ...med,
        status: (log ? log.status : "pending") as ScheduleStatus,
      };
    }).sort((a, b) => a.time.localeCompare(b.time));
    setSchedule(initialSchedule);
  }, []);

  const handleUpdateStatus = (id: string, status: ScheduleStatus) => {
    setSchedule((currentSchedule) =>
      currentSchedule.map((med) =>
        med.id === id ? { ...med, status } : med
      )
    );
    // In a real app, you'd also post this to a server
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Schedule</CardTitle>
        <CardDescription>
          Log your medications for today. Click the button to mark as taken or skipped.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {schedule.length > 0 ? (
            schedule.map((med) => (
              <div
                key={med.id}
                className={cn(
                  "flex items-center justify-between rounded-lg border p-4 transition-colors",
                  med.status !== "pending" && "bg-secondary"
                )}
              >
                <div className="flex items-center gap-4">
                  <Pill className="h-6 w-6 text-primary" />
                  <div>
                    <p
                      className={cn(
                        "font-semibold",
                        med.status !== "pending" && "text-muted-foreground line-through"
                      )}
                    >
                      {med.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {med.dosage} - {med.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {med.status === "pending" ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleUpdateStatus(med.id, "taken")}
                        aria-label={`Log ${med.name} as taken`}
                      >
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Take
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleUpdateStatus(med.id, "skipped")}
                        aria-label={`Log ${med.name} as skipped`}
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Skip
                      </Button>
                    </>
                  ) : med.status === "taken" ? (
                     <Button
                        variant="ghost"
                        size="sm"
                        disabled
                        aria-label={`Logged ${med.name} as taken`}
                      >
                        <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
                        Taken
                      </Button>
                  ) : (
                     <Button
                        variant="ghost"
                        size="sm"
                        disabled
                        aria-label={`Logged ${med.name} as skipped`}
                      >
                        <XCircle className="mr-2 h-4 w-4 text-red-500" />
                        Skipped
                      </Button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No medications scheduled for today.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
