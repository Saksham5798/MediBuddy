import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AiAssistantPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
        AI Assistant
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>AI Assistant</CardTitle>
          <CardDescription>
            Your personal AI health assistant.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>AI Assistant chat interface will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
