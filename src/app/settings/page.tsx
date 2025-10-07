"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

export default function SettingsPage() {
  const { setTheme, theme } = useTheme();
  const { language, setLanguage, translations } = useLanguage();

  const t = translations[language] || translations.en;

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
        {t.settings.title}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{t.settings.appearance.title}</CardTitle>
          <CardDescription>
            {t.settings.appearance.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <Label htmlFor="language" className="text-muted-foreground">
              {t.settings.language.label}
            </Label>
            <Select
              value={language}
              onValueChange={(value) => setLanguage(value as 'en' | 'es' | 'fr' | 'hi' | 'mr')}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="hi">हिन्दी</SelectItem>
                <SelectItem value="mr">मराठी</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="theme">{t.settings.darkMode.label}</Label>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
