import { useEffect, useState } from "react";
import { useLocation, useParams } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useApplications } from "@/hooks/use-applications";
import { useLanguage } from "@/hooks/use-language";
import { Platform, ApplicationStatus, DeadlineType } from "@/types/application";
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
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  companyName: z.string().min(1, { message: "Zorunlu alan" }),
  position: z.string().min(1, { message: "Zorunlu alan" }),
  platform: z.enum(["LinkedIn", "Youthall", "Kariyer.net", "E-posta", "Şirket sitesi", "Diğer"]),
  applicationDate: z.string().min(1, { message: "Zorunlu alan" }),
  status: z.enum(["Başvuruldu", "Beklemede", "Mülakat", "Reddedildi", "Kabul edildi"]),
  notes: z.string().optional(),
  applicationLink: z.string().optional(),
  cvFileName: z.string().optional(),
  coverLetterFileName: z.string().optional(),
  linkedinHrContacted: z.boolean(),
  linkedinTeamContacted: z.boolean(),
  linkedinNote: z.string().optional(),
  emailSent: z.boolean(),
  emailAddress: z.string().optional(),
  emailDate: z.string().optional(),
  emailNote: z.string().optional(),
  hasDeadline: z.boolean(),
  deadlineType: z.enum(["Video mülakat", "Case study", "Evrak gönderimi", "Follow-up", "Diğer"]).optional(),
  deadlineDate: z.string().optional(),
  deadlineNote: z.string().optional(),
});

export default function ApplicationForm() {
  const params = useParams();
  const isEditing = params.id && params.id !== "new";
  const { getApplication, addApplication, updateApplication, isLoaded } = useApplications();
  const { t } = useLanguage();
  const [, setLocation] = useLocation();

  const [linkedinOpen, setLinkedinOpen] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [deadlineOpen, setDeadlineOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      position: "",
      platform: "LinkedIn",
      applicationDate: new Date().toISOString().split("T")[0],
      status: "Başvuruldu",
      notes: "",
      applicationLink: "",
      cvFileName: "",
      coverLetterFileName: "",
      linkedinHrContacted: false,
      linkedinTeamContacted: false,
      linkedinNote: "",
      emailSent: false,
      emailAddress: "",
      emailDate: "",
      emailNote: "",
      hasDeadline: false,
      deadlineType: "Diğer",
      deadlineDate: "",
      deadlineNote: "",
    },
  });

  const emailSent = form.watch("emailSent");
  const hasDeadline = form.watch("hasDeadline");

  useEffect(() => {
    if (isLoaded && isEditing) {
      const app = getApplication(params.id!);
      if (app) {
        form.reset({
          companyName: app.companyName,
          position: app.position,
          platform: app.platform,
          applicationDate: app.applicationDate.split("T")[0],
          status: app.status,
          notes: app.notes || "",
          applicationLink: app.applicationLink || "",
          cvFileName: app.cvFileName || "",
          coverLetterFileName: app.coverLetterFileName || "",
          linkedinHrContacted: app.linkedinHrContacted,
          linkedinTeamContacted: app.linkedinTeamContacted,
          linkedinNote: app.linkedinNote || "",
          emailSent: app.emailSent,
          emailAddress: app.emailAddress || "",
          emailDate: app.emailDate ? app.emailDate.split("T")[0] : "",
          emailNote: app.emailNote || "",
          hasDeadline: app.hasDeadline || false,
          deadlineType: app.deadlineType || "Diğer",
          deadlineDate: app.deadlineDate || "",
          deadlineNote: app.deadlineNote || "",
        });
        if (app.linkedinHrContacted || app.linkedinTeamContacted || app.linkedinNote) setLinkedinOpen(true);
        if (app.emailSent) setEmailOpen(true);
        if (app.hasDeadline) setDeadlineOpen(true);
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
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => window.history.back()}
          className="text-muted-foreground"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="text-xl font-semibold tracking-tight">
          {isEditing ? t.form.editTitle : t.form.newTitle}
        </h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <Card className="shadow-none border-border">
            <CardContent className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField control={form.control} name="companyName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.form.companyName}</FormLabel>
                    <FormControl><Input placeholder="Acme Corp" {...field} data-testid="input-company-name" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="position" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.form.positionName}</FormLabel>
                    <FormControl><Input placeholder="Frontend Developer" {...field} data-testid="input-position" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="platform" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.form.platform}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger data-testid="select-platform"><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        {(Object.keys(t.platforms) as Platform[]).map((p) => (
                          <SelectItem key={p} value={p}>{t.platforms[p]}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="applicationDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.form.applicationDate}</FormLabel>
                    <FormControl><Input type="date" {...field} data-testid="input-date" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="status" render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>{t.form.status}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger data-testid="select-status"><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>
                        {(Object.keys(t.status) as ApplicationStatus[]).map((s) => (
                          <SelectItem key={s} value={s}>{t.status[s]}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              <FormField control={form.control} name="applicationLink" render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t.form.applicationLink}{" "}
                    <span className="text-muted-foreground font-normal text-xs">{t.form.optional}</span>
                  </FormLabel>
                  <FormControl><Input placeholder="https://..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="notes" render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    {t.form.notes}{" "}
                    <span className="text-muted-foreground font-normal text-xs">{t.form.optional}</span>
                  </FormLabel>
                  <FormControl>
                    <Textarea className="min-h-[80px] resize-none" placeholder="..." {...field} data-testid="textarea-notes" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <FormField control={form.control} name="cvFileName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t.form.cvFileName}{" "}
                      <span className="text-muted-foreground font-normal text-xs">{t.form.optional}</span>
                    </FormLabel>
                    <FormControl><Input placeholder="resume_v2.pdf" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="coverLetterFileName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t.form.coverLetterFileName}{" "}
                      <span className="text-muted-foreground font-normal text-xs">{t.form.optional}</span>
                    </FormLabel>
                    <FormControl><Input placeholder="cover_letter.pdf" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
            </CardContent>
          </Card>

          {/* Deadline Section */}
          <Card className="shadow-none border-border overflow-hidden">
            <button
              type="button"
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-muted/40 transition-colors"
              onClick={() => setDeadlineOpen((o) => !o)}
              data-testid="toggle-deadline-section"
            >
              <CardTitle className="text-sm font-medium">{t.form.deadlineSection}</CardTitle>
              {deadlineOpen ? (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
            {deadlineOpen && (
              <CardContent className="px-6 pb-6 pt-0 border-t border-border space-y-5">
                <div className="pt-5">
                  <FormField control={form.control} name="hasDeadline" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between">
                      <FormLabel className="font-normal text-sm text-muted-foreground">
                        {t.form.hasDeadline}
                      </FormLabel>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-has-deadline" />
                      </FormControl>
                    </FormItem>
                  )} />
                </div>
                {hasDeadline && (
                  <div className="space-y-4 pt-2 border-t border-border/50">
                    <FormField control={form.control} name="deadlineType" render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.form.deadlineType}</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger data-testid="select-deadline-type"><SelectValue /></SelectTrigger></FormControl>
                          <SelectContent>
                            {(Object.keys(t.deadlineTypes) as DeadlineType[]).map((dt) => (
                              <SelectItem key={dt} value={dt}>{t.deadlineTypes[dt]}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="deadlineDate" render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.form.deadlineDate}</FormLabel>
                        <FormControl><Input type="date" {...field} data-testid="input-deadline-date" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="deadlineNote" render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {t.form.deadlineNote}{" "}
                          <span className="text-muted-foreground font-normal text-xs">{t.form.optional}</span>
                        </FormLabel>
                        <FormControl><Input placeholder="..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                )}
              </CardContent>
            )}
          </Card>

          {/* LinkedIn Section */}
          <Card className="shadow-none border-border overflow-hidden">
            <button
              type="button"
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-muted/40 transition-colors"
              onClick={() => setLinkedinOpen((o) => !o)}
              data-testid="toggle-linkedin-section"
            >
              <CardTitle className="text-sm font-medium">{t.form.linkedinSection}</CardTitle>
              {linkedinOpen ? (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
            {linkedinOpen && (
              <CardContent className="px-6 pb-6 pt-0 border-t border-border space-y-4">
                <div className="pt-5">
                  <FormField control={form.control} name="linkedinHrContacted" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between">
                      <FormLabel className="font-normal text-sm text-muted-foreground">{t.form.hrContacted}</FormLabel>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-hr-contacted" />
                      </FormControl>
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="linkedinTeamContacted" render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between">
                    <FormLabel className="font-normal text-sm text-muted-foreground">{t.form.teamContacted}</FormLabel>
                    <FormControl>
                      <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-team-contacted" />
                    </FormControl>
                  </FormItem>
                )} />
                <FormField control={form.control} name="linkedinNote" render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t.form.linkedinNote}{" "}
                      <span className="text-muted-foreground font-normal text-xs">{t.form.optional}</span>
                    </FormLabel>
                    <FormControl><Input placeholder="..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </CardContent>
            )}
          </Card>

          {/* Email Section */}
          <Card className="shadow-none border-border overflow-hidden">
            <button
              type="button"
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-muted/40 transition-colors"
              onClick={() => setEmailOpen((o) => !o)}
              data-testid="toggle-email-section"
            >
              <CardTitle className="text-sm font-medium">{t.form.emailSection}</CardTitle>
              {emailOpen ? (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
            {emailOpen && (
              <CardContent className="px-6 pb-6 pt-0 border-t border-border space-y-4">
                <div className="pt-5">
                  <FormField control={form.control} name="emailSent" render={({ field }) => (
                    <FormItem className="flex flex-row items-center justify-between">
                      <FormLabel className="font-normal text-sm text-muted-foreground">{t.form.emailSent}</FormLabel>
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} data-testid="switch-email-sent" />
                      </FormControl>
                    </FormItem>
                  )} />
                </div>
                {emailSent && (
                  <div className="space-y-4 pt-2 border-t border-border/50">
                    <FormField control={form.control} name="emailAddress" render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.form.emailAddress}</FormLabel>
                        <FormControl><Input type="email" placeholder="hr@acme.com" {...field} data-testid="input-email-address" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="emailDate" render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.form.emailDate}</FormLabel>
                        <FormControl><Input type="date" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="emailNote" render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {t.form.emailNote}{" "}
                          <span className="text-muted-foreground font-normal text-xs">{t.form.optional}</span>
                        </FormLabel>
                        <FormControl><Input placeholder="..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                )}
              </CardContent>
            )}
          </Card>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => window.history.back()} data-testid="button-cancel">
              {t.form.cancel}
            </Button>
            <Button type="submit" data-testid="button-save">
              {t.form.save}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
