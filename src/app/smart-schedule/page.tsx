import { AdjustmentForm } from "@/components/smart-schedule/adjustment-form";
import { Separator } from "@/components/ui/separator";

export default function SmartSchedulePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
          Smart Schedule Adjustment
        </h1>
        <p className="text-muted-foreground mt-2">
          Let our AI assistant optimize your medication schedule based on your
          daily routine.
        </p>
      </div>
      <Separator />
      <AdjustmentForm />
    </div>
  );
}
