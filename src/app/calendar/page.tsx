import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
        Calendar
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Medication Calendar</CardTitle>
          <CardDescription>
            View your medication schedule.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Calendar view will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
