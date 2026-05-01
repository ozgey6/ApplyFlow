import { useLanguage } from "@/hooks/use-language";
import { useTheme } from "@/hooks/use-theme";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function Settings() {
  const { t, language, setLanguage } = useLanguage();
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold tracking-tight">{t.app.settings}</h1>

      <Card className="shadow-none border-border">
        <CardHeader className="px-6 pt-5 pb-3">
          <CardTitle className="text-sm font-medium">{t.app.language}</CardTitle>
          <CardDescription className="text-xs">
            {language === "tr"
              ? "Uygulama arayüzü için dil seçin."
              : "Select your preferred language."}
          </CardDescription>
        </CardHeader>
        <CardContent className="px-6 pb-5">
          <RadioGroup
            value={language}
            onValueChange={(val) => setLanguage(val as "tr" | "en")}
            className="space-y-2"
            data-testid="radio-language"
          >
            <div className="flex items-center gap-3 py-2 px-3 rounded-md hover:bg-muted/50 transition-colors cursor-pointer">
              <RadioGroupItem value="tr" id="tr" />
              <Label htmlFor="tr" className="cursor-pointer font-normal text-sm flex-1">
                Türkçe
              </Label>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 rounded-md hover:bg-muted/50 transition-colors cursor-pointer">
              <RadioGroupItem value="en" id="en" />
              <Label htmlFor="en" className="cursor-pointer font-normal text-sm flex-1">
                English
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <Card className="shadow-none border-border">
        <CardHeader className="px-6 pt-5 pb-3">
          <CardTitle className="text-sm font-medium">{t.settings.themeTitle}</CardTitle>
          <CardDescription className="text-xs">{t.settings.themeDesc}</CardDescription>
        </CardHeader>
        <CardContent className="px-6 pb-5">
          <RadioGroup
            value={theme}
            onValueChange={(val) => setTheme(val as "light" | "dark")}
            className="space-y-2"
            data-testid="radio-theme"
          >
            <div className="flex items-center gap-3 py-2 px-3 rounded-md hover:bg-muted/50 transition-colors cursor-pointer">
              <RadioGroupItem value="light" id="light" />
              <Label htmlFor="light" className="cursor-pointer font-normal text-sm flex-1">
                {t.settings.light}
              </Label>
            </div>
            <div className="flex items-center gap-3 py-2 px-3 rounded-md hover:bg-muted/50 transition-colors cursor-pointer">
              <RadioGroupItem value="dark" id="dark" />
              <Label htmlFor="dark" className="cursor-pointer font-normal text-sm flex-1">
                {t.settings.dark}
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  );
}
