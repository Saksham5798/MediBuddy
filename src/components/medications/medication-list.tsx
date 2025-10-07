"use client";

import { Pill, Trash2, BellRing, AlertTriangle } from "lucide-react";
import { useMedicationStore } from "@/lib/store";

import { AddMedicationDialog } from "@/components/dashboard/add-medication-dialog";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { useToast } from "@/hooks/use-toast";

export function MedicationList() {
  const { medications, addMedication, deleteMedication } = useMedicationStore();
  const { toast } = useToast();

  const handleDeleteMedication = (id: string) => {
    deleteMedication(id);
    toast({
      title: "Medication Removed",
      description: "The medication has been deleted from your list.",
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <AddMedicationDialog onAddMedication={addMedication}>
          <Button>Add Medication</Button>
        </AddMedicationDialog>
      </div>
      <div className="space-y-4">
        {medications.length > 0 ? (
          medications.map((med) => (
            <div
              key={med.id}
              className="flex items-center justify-between rounded-lg border p-4"
            >
              <div className="flex items-center gap-4">
                <Pill className="h-6 w-6 text-primary" />
                <div>
                  <p className="font-semibold">{med.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {med.dosage} - Scheduled at {med.time}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Inventory: {med.quantity} pills
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {med.quantity <= med.refillReminder && (
                   <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="cursor-default">
                           <AlertTriangle className="h-5 w-5 text-yellow-500" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Low on pills. Time to refill!</p>
                      </TooltipContent>
                    </Tooltip>
                   </TooltipProvider>
                )}
                 <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="cursor-default">
                           <BellRing className="h-5 w-5 text-gray-400" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Refill reminder set for {med.refillReminder} pills</p>
                      </TooltipContent>
                    </Tooltip>
                   </TooltipProvider>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Delete ${med.name}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the medication from your list.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDeleteMedication(med.id)}
                      >
                        Delete
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          ))
        ) : (
          <div className="py-8 text-center text-muted-foreground">
            <p>No medications found. Add one to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
