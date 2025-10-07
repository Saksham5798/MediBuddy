"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle, Pill } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { medications, medicationLogs } from "@/lib/data";
import type { ScheduleItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function MedicationSchedule() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    // Simulate fetching and merging data
    const today = new Date().toDateString();
    const initialSchedule = medications.map((med) => ({
      ...med,
      taken: medicationLogs.some(
        (log) =>
          log.medicationId === med.id &&
          new Date(log.timestamp).toDateString() === today
      ),
    })).sort((a, b) => a.time.localeCompare(b.time));
    setSchedule(initialSchedule);
  }, []);

  const handleLogIntake = (id: string) => {
    setSchedule((currentSchedule) =>
      currentSchedule.map((med) =>
        med.id === id ? { ...med, taken: true } : med
      )
    );
    // In a real app, you'd also post this to a server
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Schedule</CardTitle>
        <CardDescription>
          Log your medications for today. Click the button to mark as taken.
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
                  med.taken && "bg-secondary"
                )}
              >
                <div className="flex items-center gap-4">
                  <Pill className="h-6 w-6 text-primary" />
                  <div>
                    <p
                      className={cn(
                        "font-semibold",
                        med.taken && "text-muted-foreground line-through"
                      )}
                    >
                      {med.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {med.dosage} - {med.time}
                    </p>
                  </div>
                </div>
                <Button
                  variant={med.taken ? "ghost" : "outline"}
                  size="sm"
                  onClick={() => handleLogIntake(med.id)}
                  disabled={med.taken}
                  aria-label={med.taken ? `Logged ${med.name}` : `Log ${med.name} as taken`}
                >
                  {med.taken ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Taken
                    </>
                  ) : (
                    <>
                      <Circle className="mr-2 h-4 w-4" />
                      Log
                    </>
                  )}
                </Button>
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
