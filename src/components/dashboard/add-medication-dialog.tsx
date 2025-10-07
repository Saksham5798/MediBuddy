"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import type { Medication } from "@/lib/types";
import type { ReactNode } from "react";
import { useState } from "react";
import { useMedicationStore } from "@/lib/store";

const daysOfWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function AddMedicationDialog({
  children,
}: {
  children: ReactNode;
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [frequency, setFrequency] = useState("daily");
  const { addMedication } = useMedicationStore();


  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const dosage = formData.get("dosage") as string;
    const selectedFrequency = formData.get("frequency") as string;
    const time = formData.get("time") as string;
    const quantity = parseInt(formData.get("quantity") as string, 10);
    const refillReminder = parseInt(
      formData.get("refillReminder") as string,
      10
    );

    let frequencyDetails: Partial<Medication> = {};
    if (selectedFrequency === "weekly") {
      const selectedDays = daysOfWeek.filter((day) => formData.has(day));
      frequencyDetails = { days: selectedDays };
    } else if (selectedFrequency === "monthly") {
      const dayOfMonth = formData.get("dayOfMonth") as string;
      frequencyDetails = { day: parseInt(dayOfMonth, 10) };
    }

    if (addMedication) {
      addMedication({
        name,
        dosage,
        time,
        frequency: selectedFrequency,
        ...frequencyDetails,
        quantity,
        refillReminder,
      });
    }

    toast({
      title: "Medication Added",
      description: `${name} (${dosage}) has been added to your schedule.`,
    });

    setOpen(false);
    event.currentTarget.reset();
    setFrequency("daily");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Medication</DialogTitle>
            <DialogDescription>
              Enter the details for your new medication.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Medication Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="e.g., Lisinopril"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dosage">Dosage</Label>
                <Input
                  id="dosage"
                  name="dosage"
                  placeholder="e.g., 10mg"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Select
                name="frequency"
                defaultValue="daily"
                onValueChange={setFrequency}
              >
                <SelectTrigger id="frequency">
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="as_needed">As Needed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {frequency === "weekly" && (
              <div className="space-y-2 rounded-md border p-4">
                <Label>Select Days</Label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {daysOfWeek.map((day) => (
                    <div key={day} className="flex items-center gap-2">
                      <Checkbox id={day} name={day} />
                      <Label htmlFor={day} className="font-normal">
                        {day}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {frequency === "monthly" && (
              <div className="space-y-2 rounded-md border p-4">
                <Label htmlFor="dayOfMonth">Day of Month</Label>
                <Input
                  id="dayOfMonth"
                  name="dayOfMonth"
                  type="number"
                  placeholder="e.g., 15"
                  min="1"
                  max="31"
                  required
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="time">Time of Day</Label>
              <Input
                id="time"
                name="time"
                type="time"
                defaultValue="09:00"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">Pills in Rx</Label>
                <Input
                  id="quantity"
                  name="quantity"
                  type="number"
                  placeholder="30"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="refillReminder">Refill Reminder</Label>
                <Input
                  id="refillReminder"
                  name="refillReminder"
                  type="number"
                  placeholder="7"
                  required
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Medication</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
