import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free Plan",
    price: "0",
    period: "",
    description: "For basic medication management.",
    features: [
      "Manage up to 3 medications",
      "Get basic reminders",
      "Track your daily doses",
    ],
    isCurrent: true,
  },
  {
    name: "Plus Plan",
    price: "499",
    period: "/month",
    description: "For comprehensive personal management.",
    features: [
      "Manage unlimited medications",
      "Get smart refill reminders",
      "Advanced progress reports",
      "Share reports with your doctor",
    ],
    isCurrent: false,
  },
  {
    name: "Family Plan",
    price: "899",
    period: "/month",
    description: "For managing your whole family's health.",
    features: [
      "All 'Plus' features",
      "Manage up to 5 family members",
      "Caregiver dashboard access",
    ],
    isCurrent: false,
  },
];

export default function SubscriptionPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
          Subscription Plans
        </h1>
        <p className="text-muted-foreground">
          Choose the plan that's right for you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              "flex flex-col",
              plan.isCurrent && "border-primary"
            )}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <div className="flex items-baseline">
                <span className="text-4xl font-bold">
                  {plan.price !== "0" && "₹"}
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-muted-foreground">{plan.period}</span>
                )}
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" disabled={plan.isCurrent}>
                {plan.isCurrent ? "Current Plan" : "Choose Plan"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
