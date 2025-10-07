import { Bell, Pill } from "lucide-react";
import { useMedicationStore } from "@/lib/store";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";


export function UpcomingReminders() {
  const { medications } = useMedicationStore();
  // In a real app, this would be filtered and sorted based on the current time
  const upcoming = medications.slice(0, 3);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">
          Upcoming Reminders
        </CardTitle>
        <Bell className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcoming.length > 0 ? (
            upcoming.map((med) => (
              <div key={med.id} className="flex items-start gap-4">
                <div className="rounded-full bg-accent p-2">
                  <Pill className="h-5 w-5 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{med.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {med.dosage} at {med.time}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No upcoming medications today.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
