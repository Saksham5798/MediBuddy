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
import { useToast } from "@/hooks/use-toast";
import type { Medication } from "@/lib/types";
import type { ReactNode } from "react";
import { useState } from "react";

export function AddMedicationDialog({
  children,
  onAddMedication,
}: {
  children: ReactNode;
  onAddMedication?: (newMed: Omit<Medication, "id">) => void;
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const dosage = formData.get("dosage") as string;
    const frequency = formData.get("frequency") as string;
    const time = formData.get("time") as string;
    const quantity = parseInt(formData.get("quantity") as string, 10);
    const refillReminder = parseInt(formData.get("refillReminder") as string, 10);

    if (onAddMedication) {
      onAddMedication({ 
        name, 
        dosage, 
        time, 
        frequency,
        quantity,
        refillReminder
      });
    }

    toast({
      title: "Medication Added",
      description: `${name} (${dosage}) scheduled for ${time}.`,
    });

    setOpen(false);
    event.currentTarget.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Medication</DialogTitle>
            <DialogDescription>
              Enter the details for your new medication.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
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
            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Select name="frequency" defaultValue="daily">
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
            <div className="space-y-2">
              <Label htmlFor="time">Time(s)</Label>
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
