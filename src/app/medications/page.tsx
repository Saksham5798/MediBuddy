import { MedicationList } from "@/components/medications/medication-list";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function MedicationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
        Medications
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Medications</CardTitle>
          <CardDescription>
            A list of all your prescribed medications.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <MedicationList />
        </CardContent>
      </Card>
    </div>
  );
}
