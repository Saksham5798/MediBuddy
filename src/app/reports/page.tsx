import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
        Reports
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Reports</CardTitle>
          <CardDescription>
            View your adherence and progress reports.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Reports will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
