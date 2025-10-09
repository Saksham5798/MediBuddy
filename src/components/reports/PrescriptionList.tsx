"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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
import { FileText, Trash2, View } from "lucide-react"
import { useAppStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";


export function PrescriptionList() {
    const { prescriptions, deletePrescription } = useAppStore();
    const { toast } = useToast();

    const handleDelete = (id: string, name: string) => {
        deletePrescription(id);
        toast({
            title: "Prescription Deleted",
            description: `${name} has been removed from your list.`
        })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Prescriptions</CardTitle>
                <CardDescription>
                    A list of your uploaded prescription files.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {prescriptions.length > 0 ? (
                        prescriptions.map((prescription) => (
                            <div key={prescription.id} className="flex items-center justify-between rounded-lg border p-4">
                                <div className="flex items-center gap-4">
                                    <FileText className="h-6 w-6 text-primary" />
                                    <div>
                                        <p className="font-semibold">{prescription.name}</p>
                                        <p className="text-sm text-muted-foreground">Uploaded on {prescription.date}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button asChild variant="outline" size="sm" disabled={!prescription.url}>
                                        <Link href={prescription.url || '#'} target="_blank" rel="noopener noreferrer">
                                            <View className="mr-2 h-4 w-4" />
                                            View
                                        </Link>
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon" aria-label={`Delete ${prescription.name}`}>
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This will permanently delete "{prescription.name}". This action cannot be undone.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(prescription.id, prescription.name)}>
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
                            <p>No prescriptions uploaded yet.</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
