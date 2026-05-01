import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function Settings() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t.app.settings}</h1>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>{t.app.language}</CardTitle>
          <CardDescription>
            {language === 'tr' ? 'Uygulama arayüzü için tercih ettiğiniz dili seçin.' : 'Select your preferred language for the application interface.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup 
            value={language} 
            onValueChange={(val) => setLanguage(val as "tr" | "en")}
            className="space-y-3"
          >
            <div className="flex items-center space-x-3 space-y-0 p-3 rounded-md border border-transparent hover:bg-muted/50 transition-colors">
              <RadioGroupItem value="tr" id="tr" />
              <Label htmlFor="tr" className="flex-1 cursor-pointer font-medium">Türkçe</Label>
            </div>
            <div className="flex items-center space-x-3 space-y-0 p-3 rounded-md border border-transparent hover:bg-muted/50 transition-colors">
              <RadioGroupItem value="en" id="en" />
              <Label htmlFor="en" className="flex-1 cursor-pointer font-medium">English</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  );
}
