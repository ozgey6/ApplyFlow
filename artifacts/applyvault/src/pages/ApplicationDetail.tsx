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
  Calendar,
  FileText,
  CheckCircle2,
  XCircle,
  Mail,
  Linkedin,
  Globe,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import { DeadlineType } from "@/types/application";

export default function ApplicationDetail() {
  const { id } = useParams();
  const { getApplication, isLoaded } = useApplications();
  const { t, language } = useLanguage();

  const app = id ? getApplication(id) : undefined;

  if (!isLoaded) return null;

  if (!app) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
        <p className="text-muted-foreground">Başvuru bulunamadı.</p>
        <Link href="/">
          <Button variant="outline">{t.details.back}</Button>
        </Link>
      </div>
    );
  }

  const locale = language === "tr" ? tr : enUS;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">{app.position}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{app.companyName}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <StatusBadge status={app.status} />
          <Link href={`/edit/${app.id}`}>
            <Button variant="outline" size="sm" className="gap-1.5" data-testid="button-edit">
              <Edit className="w-3.5 h-3.5" />
              {t.details.edit}
            </Button>
          </Link>
        </div>
      </div>

      {/* General Info */}
      <Card className="shadow-none border-border">
        <CardContent className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-5">
            <div>
              <p className="text-xs text-muted-foreground mb-1">{t.form.platform}</p>
              <p className="text-sm font-medium flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-muted-foreground" />
                {t.platforms[app.platform]}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">{t.form.applicationDate}</p>
              <p className="text-sm font-medium flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                {format(new Date(app.applicationDate), "d MMMM yyyy", { locale })}
              </p>
            </div>
          </div>

          {app.applicationLink && (
            <div className="pt-4 border-t border-border/60">
              <p className="text-xs text-muted-foreground mb-1.5">{t.details.applicationLink}</p>
              <a
                href={app.applicationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline flex items-center gap-1.5 break-all"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                {app.applicationLink}
              </a>
            </div>
          )}

          {app.notes && (
            <div className="pt-4 border-t border-border/60">
              <p className="text-xs text-muted-foreground mb-2">{t.form.notes}</p>
              <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground/80">{app.notes}</p>
            </div>
          )}

          {(app.cvFileName || app.coverLetterFileName) && (
            <div className="pt-4 border-t border-border/60">
              <p className="text-xs text-muted-foreground mb-2">{t.details.files}</p>
              <div className="space-y-1.5">
                {app.cvFileName && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>{app.cvFileName}</span>
                  </div>
                )}
                {app.coverLetterFileName && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>{app.coverLetterFileName}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Deadline */}
      {app.hasDeadline && (
        <Card className="shadow-none border-border">
          <CardHeader className="px-6 pt-5 pb-4">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              {t.details.deadline}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-0 space-y-3">
            {app.deadlineType && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">{t.form.deadlineType}</p>
                <p className="text-sm font-medium">
                  {t.deadlineTypes[app.deadlineType as DeadlineType]}
                </p>
              </div>
            )}
            {app.deadlineDate && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">{t.form.deadlineDate}</p>
                <p className="text-sm font-medium">
                  {format(new Date(app.deadlineDate), "d MMMM yyyy", { locale })}
                </p>
              </div>
            )}
            {app.deadlineNote && (
              <div>
                <p className="text-xs text-muted-foreground mb-1">{t.form.deadlineNote}</p>
                <p className="text-sm text-foreground/80">{app.deadlineNote}</p>
              </div>
            )}
            {app.deadlineCompleted && (
              <div className="flex items-center gap-1.5 text-green-600 text-sm pt-1">
                <CheckCircle2 className="w-4 h-4" />
                {t.tasks.done}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* LinkedIn */}
      <Card className="shadow-none border-border">
        <CardHeader className="px-6 pt-5 pb-4">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Linkedin className="w-4 h-4 text-[#0A66C2]" />
            {t.form.linkedinSection}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 pb-6 pt-0 space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">{t.form.hrContacted}</span>
            {app.linkedinHrContacted ? (
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            ) : (
              <XCircle className="w-4 h-4 text-muted-foreground/25" />
            )}
          </div>
          <div className="flex items-center justify-between py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">{t.form.teamContacted}</span>
            {app.linkedinTeamContacted ? (
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            ) : (
              <XCircle className="w-4 h-4 text-muted-foreground/25" />
            )}
          </div>
          {app.linkedinNote ? (
            <div className="pt-1">
              <p className="text-xs text-muted-foreground mb-1.5">{t.form.linkedinNote}</p>
              <p className="text-sm text-foreground/80">{app.linkedinNote}</p>
            </div>
          ) : (
            !app.linkedinHrContacted && !app.linkedinTeamContacted && (
              <p className="text-sm text-muted-foreground/40 py-1">—</p>
            )
          )}
        </CardContent>
      </Card>

      {/* Email */}
      <Card className="shadow-none border-border">
        <CardHeader className="px-6 pt-5 pb-4">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Mail className="w-4 h-4 text-muted-foreground" />
            {t.form.emailSection}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 pb-6 pt-0 space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-border/50">
            <span className="text-sm text-muted-foreground">{t.form.emailSent}</span>
            {app.emailSent ? (
              <CheckCircle2 className="w-4 h-4 text-green-600" />
            ) : (
              <XCircle className="w-4 h-4 text-muted-foreground/25" />
            )}
          </div>
          {app.emailSent ? (
            <div className="space-y-3 pt-1">
              {app.emailAddress && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{t.form.emailAddress}</p>
                  <p className="text-sm font-medium">{app.emailAddress}</p>
                </div>
              )}
              {app.emailDate && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{t.form.emailDate}</p>
                  <p className="text-sm">{format(new Date(app.emailDate), "d MMMM yyyy", { locale })}</p>
                </div>
              )}
              {app.emailNote && (
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{t.form.emailNote}</p>
                  <p className="text-sm text-foreground/80">{app.emailNote}</p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground/40 py-1">—</p>
          )}
        </CardContent>
      </Card>

      <p className="text-xs text-muted-foreground/40 text-right pb-4">
        {t.details.createdAt}: {format(new Date(app.createdAt), "d MMM yyyy HH:mm", { locale })}
      </p>
    </div>
  );
}
