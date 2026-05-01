import { useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useApplications } from "@/hooks/use-applications";
import { useLanguage } from "@/hooks/use-language";
import { Application, ApplicationStatus, Platform } from "@/types/application";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  companyName: z.string().min(1, { message: "Required" }),
  position: z.string().min(1, { message: "Required" }),
  platform: z.enum(["LinkedIn", "Youthall", "Kariyer.net", "E-posta", "Şirket sitesi", "Diğer"]),
  applicationDate: z.string().min(1, { message: "Required" }),
  status: z.enum(["Başvuruldu", "Beklemede", "Mülakat", "Reddedildi", "Kabul edildi"]),
  notes: z.string().optional(),
  cvFileName: z.string().optional(),
  coverLetterFileName: z.string().optional(),
  linkedinHrContacted: z.boolean(),
  linkedinTeamContacted: z.boolean(),
  linkedinNote: z.string().optional(),
  emailSent: z.boolean(),
  emailAddress: z.string().optional(),
  emailDate: z.string().optional(),
  emailNote: z.string().optional(),
});

export default function ApplicationForm() {
  const params = useParams();
  const isEditing = params.id && params.id !== "new";
  const { getApplication, addApplication, updateApplication, isLoaded } = useApplications();
  const { t } = useLanguage();
  const [, setLocation] = useLocation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      position: "",
      platform: "LinkedIn",
      applicationDate: new Date().toISOString().split('T')[0],
      status: "Başvuruldu",
      notes: "",
      cvFileName: "",
      coverLetterFileName: "",
      linkedinHrContacted: false,
      linkedinTeamContacted: false,
      linkedinNote: "",
      emailSent: false,
      emailAddress: "",
      emailDate: "",
      emailNote: "",
    },
  });

  const emailSent = form.watch("emailSent");

  useEffect(() => {
    if (isLoaded && isEditing) {
      const app = getApplication(params.id!);
      if (app) {
        form.reset({
          companyName: app.companyName,
          position: app.position,
          platform: app.platform,
          applicationDate: app.applicationDate.split('T')[0],
          status: app.status,
          notes: app.notes || "",
          cvFileName: app.cvFileName || "",
          coverLetterFileName: app.coverLetterFileName || "",
          linkedinHrContacted: app.linkedinHrContacted,
          linkedinTeamContacted: app.linkedinTeamContacted,
          linkedinNote: app.linkedinNote || "",
          emailSent: app.emailSent,
          emailAddress: app.emailAddress || "",
          emailDate: app.emailDate ? app.emailDate.split('T')[0] : "",
          emailNote: app.emailNote || "",
        });
      } else {
        setLocation("/404");
      }
    }
  }, [isLoaded, isEditing, params.id, getApplication, form, setLocation]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    if (isEditing) {
      updateApplication(params.id!, values);
      toast.success(t.form.saveSuccess);
      setLocation(`/application/${params.id}`);
    } else {
      const newApp = addApplication(values);
      toast.success(t.form.saveSuccess);
      setLocation(`/application/${newApp.id}`);
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => window.history.back()}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-2xl font-bold tracking-tight">
          {isEditing ? t.form.editTitle : t.form.newTitle}
        </h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{t.details.generalInfo}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.form.companyName}</FormLabel>
                      <FormControl>
                        <Input placeholder="Acme Corp" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="position"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.form.positionName}</FormLabel>
                      <FormControl>
                        <Input placeholder="Frontend Developer" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="platform"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.form.platform}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select platform" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {(Object.keys(t.platforms) as Platform[]).map(p => (
                            <SelectItem key={p} value={p}>{t.platforms[p]}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="applicationDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.form.applicationDate}</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.form.status}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {(Object.keys(t.status) as ApplicationStatus[]).map(s => (
                            <SelectItem key={s} value={s}>{t.status[s]}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.form.notes} {t.form.optional}</FormLabel>
                    <FormControl>
                      <Textarea className="min-h-[100px]" placeholder="..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{t.details.files}</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="cvFileName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.form.cvFileName} {t.form.optional}</FormLabel>
                    <FormControl>
                      <Input placeholder="resume_v2.pdf" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="coverLetterFileName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.form.coverLetterFileName} {t.form.optional}</FormLabel>
                    <FormControl>
                      <Input placeholder="cover_letter_acme.pdf" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">{t.form.linkedinSection}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="linkedinHrContacted"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 shadow-sm">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">{t.form.hrContacted}</FormLabel>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="linkedinTeamContacted"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 shadow-sm">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">{t.form.teamContacted}</FormLabel>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="linkedinNote"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.form.linkedinNote} {t.form.optional}</FormLabel>
                      <FormControl>
                        <Input placeholder="..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">{t.form.emailSection}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="emailSent"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4 shadow-sm">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">{t.form.emailSent}</FormLabel>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {emailSent && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <FormField
                      control={form.control}
                      name="emailAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.form.emailAddress}</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="hr@acme.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="emailDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.form.emailDate}</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="emailNote"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t.form.emailNote} {t.form.optional}</FormLabel>
                          <FormControl>
                            <Input placeholder="..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={() => window.history.back()}>
              {t.form.cancel}
            </Button>
            <Button type="submit">
              {t.form.save}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
