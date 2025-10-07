"use client";

import { useState } from "react";
import Link from "next/link";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const { toast } = useToast();
  const [name, setName] = useState("User");
  const [email, setEmail] = useState("user@example.com");
  const [age, setAge] = useState("");
  const [doctor, setDoctor] = useState("");
  const [hospital, setHospital] = useState("");

  const handleSaveChanges = () => {
    // In a real app, you would save this data to a backend.
    toast({
      title: "Profile Updated",
      description: "Your changes have been saved successfully.",
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
        Profile
      </h1>
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Update your personal details and health information here.
              </CardDescription>
            </div>
             <Button asChild variant="outline">
                <Link href="/subscription">Manage Subscription</Link>
             </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-2">
                <Button variant="outline">Change Photo</Button>
                 <Badge>Free Plan</Badge>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                placeholder="e.g., 35"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="doctor">Family Doctor</Label>
              <Input
                id="doctor"
                placeholder="e.g., Dr. Smith"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="hospital">Hospital Address</Label>
            <Textarea
              id="hospital"
              placeholder="e.g., 123 Health St, Wellness City"
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
            />
          </div>
          <Button onClick={handleSaveChanges}>Save Changes</Button>
        </CardContent>
      </Card>
    </div>
  );
}
