"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { medicationLogs } from "@/lib/data";
import { useMedicationStore } from "@/lib/store";
import type { Medication, MedicationLog } from "@/lib/types";
import { CheckCircle2, XCircle, Circle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type DayLog = {
  medication: Medication;
  log: MedicationLog | null;
  status: "taken" | "skipped" | "pending";
};

export default function CalendarPage() {
  const { medications } = useMedicationStore();
  const [date, setDate] = useState<Date | undefined>(new Date());

  const daysWithSkips = useMemo(() => {
    const dates = medicationLogs
      .filter((log) => log.status === "skipped")
      .map((log) => new Date(log.timestamp));
    return dates;
  }, []);

  const selectedDayLog = useMemo<DayLog[]>(() => {
    if (!date) return [];

    const selectedDateString = date.toDateString();

    const dailyMedications = medications.filter(med => med.frequency === 'daily'); // Simplified for demo

    return dailyMedications.map((med) => {
      const logForMed = medicationLogs.find(
        (log) =>
          log.medicationId === med.id &&
          new Date(log.timestamp).toDateString() === selectedDateString
      );

      return {
        medication: med,
        log: logForMed || null,
        status: logForMed ? logForMed.status : "pending",
      };
    });
  }, [date, medications]);

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
        Calendar
      </h1>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardContent className="p-2 sm:p-4">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md"
              modifiers={{ skipped: daysWithSkips }}
              modifiersClassNames={{
                skipped:
                  "before:absolute before:bottom-1 before:left-1/2 before:-translate-x-1/2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-red-500",
              }}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>
              Report for {date ? date.toLocaleDateString() : "..."}
            </CardTitle>
            <CardDescription>
              Medication status for the selected day.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedDayLog.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medication</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selectedDayLog.map(({ medication, status }) => (
                    <TableRow key={medication.id}>
                      <TableCell className="font-medium">
                        {medication.name}
                        <p className="text-sm text-muted-foreground">{medication.dosage}</p>
                      </TableCell>
                      <TableCell>{medication.time}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          {status === "taken" && (
                            <>
                              <span className="hidden sm:inline">Taken</span>
                              <CheckCircle2 className="h-5 w-5 text-green-500" />
                            </>
                          )}
                          {status === "skipped" && (
                            <>
                             <span className="hidden sm:inline">Skipped</span>
                             <XCircle className="h-5 w-5 text-red-500" />
                            </>
                          )}
                          {status === "pending" && (
                             <>
                              <span className="hidden sm:inline">Pending</span>
                              <Circle className="h-5 w-5 text-muted-foreground" />
                             </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="py-8 text-center text-muted-foreground">
                No medication records for this day.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
