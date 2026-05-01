import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { useApplications } from "@/hooks/use-applications";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr, enUS } from "date-fns/locale";
import { 
  ArrowLeft, 
  Edit, 
  Building, 
  MapPin, 
  Calendar, 
  FileText, 
  Link as LinkIcon,
  CheckCircle2,
  XCircle,
  Mail,
  Linkedin
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function ApplicationDetail() {
  const { id } = useParams();
  const { getApplication, isLoaded } = useApplications();
  const { t, language } = useLanguage();

  const app = id ? getApplication(id) : undefined;

  if (!isLoaded) return null;

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-muted-foreground text-lg">Application not found</p>
        <Link href="/">
          <Button variant="outline">{t.details.back}</Button>
        </Link>
      </div>
    );
  }

  const locale = language === 'tr' ? tr : enUS;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{app.position}</h1>
            <div className="flex items-center gap-2 text-muted-foreground mt-1">
              <Building className="w-4 h-4" />
              <span>{app.companyName}</span>
              <span className="text-border mx-2">•</span>
              <StatusBadge status={app.status} />
            </div>
          </div>
        </div>
        <Link href={`/edit/${app.id}`}>
          <Button className="gap-2">
            <Edit className="w-4 h-4" />
            {t.details.edit}
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{t.details.generalInfo}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">{t.form.platform}</p>
                  <p className="font-medium flex items-center gap-2">
                    <LinkIcon className="w-4 h-4 text-muted-foreground" />
                    {t.platforms[app.platform]}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">{t.form.applicationDate}</p>
                  <p className="font-medium flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    {format(new Date(app.applicationDate), 'MMMM d, yyyy', { locale })}
                  </p>
                </div>
              </div>
              
              {app.notes && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">{t.form.notes}</p>
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{app.notes}</p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Linkedin className="w-5 h-5 text-[#0A66C2]" />
                  {t.form.linkedinSection}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t.form.hrContacted}</span>
                  {app.linkedinHrContacted ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <XCircle className="w-5 h-5 text-muted-foreground/30" />}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t.form.teamContacted}</span>
                  {app.linkedinTeamContacted ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <XCircle className="w-5 h-5 text-muted-foreground/30" />}
                </div>
                {app.linkedinNote && (
                  <div className="pt-2 mt-2 border-t border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">{t.form.linkedinNote}</p>
                    <p className="text-sm">{app.linkedinNote}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  {t.form.emailSection}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t.form.emailSent}</span>
                  {app.emailSent ? <CheckCircle2 className="w-5 h-5 text-green-600" /> : <XCircle className="w-5 h-5 text-muted-foreground/30" />}
                </div>
                {app.emailSent && (
                  <div className="space-y-3 pt-2 mt-2 border-t border-border/50">
                    {app.emailAddress && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">{t.form.emailAddress}</p>
                        <p className="text-sm font-medium">{app.emailAddress}</p>
                      </div>
                    )}
                    {app.emailDate && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">{t.form.emailDate}</p>
                        <p className="text-sm">{format(new Date(app.emailDate), 'MMMM d, yyyy', { locale })}</p>
                      </div>
                    )}
                    {app.emailNote && (
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">{t.form.emailNote}</p>
                        <p className="text-sm">{app.emailNote}</p>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{t.details.files}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{t.form.cvFileName}</p>
                {app.cvFileName ? (
                  <div className="flex items-center gap-2 text-sm p-3 bg-muted/50 rounded-md border border-border">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="font-medium truncate">{app.cvFileName}</span>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">None</p>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{t.form.coverLetterFileName}</p>
                {app.coverLetterFileName ? (
                  <div className="flex items-center gap-2 text-sm p-3 bg-muted/50 rounded-md border border-border">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="font-medium truncate">{app.coverLetterFileName}</span>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground italic">None</p>
                )}
              </div>
            </CardContent>
          </Card>
          
          <div className="text-xs text-muted-foreground text-center">
            {t.details.createdAt}: {format(new Date(app.createdAt), 'MMM d, yyyy HH:mm', { locale })}
          </div>
        </div>
      </div>
    </div>
  );
}
