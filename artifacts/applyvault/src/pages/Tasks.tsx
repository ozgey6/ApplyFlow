import { useMemo } from "react";
import { useApplications } from "@/hooks/use-applications";
import { useLanguage } from "@/hooks/use-language";
import { useLocation } from "wouter";
import { format, isPast, isToday } from "date-fns";
import { tr, enUS } from "date-fns/locale";
import { CheckCircle2, Circle, AlertCircle, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeadlineType } from "@/types/application";

export default function Tasks() {
  const { applications, isLoaded, toggleDeadlineCompleted } = useApplications();
  const { t, language } = useLanguage();
  const [, setLocation] = useLocation();
  const locale = language === "tr" ? tr : enUS;

  const tasks = useMemo(() => {
    return applications
      .filter((a) => a.hasDeadline && a.deadlineDate)
      .sort((a, b) => {
        if (a.deadlineCompleted !== b.deadlineCompleted) {
          return a.deadlineCompleted ? 1 : -1;
        }
        return new Date(a.deadlineDate!).getTime() - new Date(b.deadlineDate!).getTime();
      });
  }, [applications]);

  if (!isLoaded) return null;

  const getDateLabel = (dateStr: string, completed: boolean) => {
    if (completed) return null;
    const d = new Date(dateStr);
    if (isToday(d)) return { label: language === "tr" ? "Bugün" : "Today", color: "text-amber-600" };
    if (isPast(d)) return { label: t.tasks.overdue, color: "text-red-500" };
    return null;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold tracking-tight">{t.tasks.title}</h1>

      {tasks.length === 0 ? (
        <div className="border border-border rounded-lg py-16 text-center">
          <p className="text-sm text-muted-foreground">{t.tasks.noTasks}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {tasks.map((app) => {
            const done = !!app.deadlineCompleted;
            const dateLabel = app.deadlineDate ? getDateLabel(app.deadlineDate, done) : null;
            const deadlineTypeTr = app.deadlineType
              ? t.deadlineTypes[app.deadlineType as DeadlineType]
              : "—";

            return (
              <div
                key={app.id}
                className={`flex items-center gap-4 px-5 py-4 rounded-lg border transition-colors ${
                  done
                    ? "border-border/40 bg-muted/20 opacity-60"
                    : "border-border bg-card hover:bg-muted/30"
                }`}
                data-testid={`task-row-${app.id}`}
              >
                <button
                  onClick={() => toggleDeadlineCompleted(app.id)}
                  className="shrink-0 text-muted-foreground hover:text-primary transition-colors"
                  data-testid={`button-toggle-task-${app.id}`}
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <Circle className="w-5 h-5" />
                  )}
                </button>

                <div
                  className="flex-1 min-w-0 cursor-pointer"
                  onClick={() => setLocation(`/application/${app.id}`)}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-sm font-medium ${done ? "line-through text-muted-foreground" : ""}`}>
                      {app.companyName}
                    </span>
                    <span className="text-xs text-muted-foreground/60">·</span>
                    <span className="text-sm text-muted-foreground">{deadlineTypeTr}</span>
                    {dateLabel && (
                      <span className={`text-xs font-medium flex items-center gap-1 ${dateLabel.color}`}>
                        <AlertCircle className="w-3 h-3" />
                        {dateLabel.label}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <Building className="w-3 h-3 text-muted-foreground/50" />
                    <span className="text-xs text-muted-foreground">{app.position}</span>
                    {app.deadlineDate && (
                      <>
                        <span className="text-xs text-muted-foreground/40">·</span>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(app.deadlineDate), "d MMM yyyy", { locale })}
                        </span>
                      </>
                    )}
                    {app.deadlineNote && (
                      <>
                        <span className="text-xs text-muted-foreground/40">·</span>
                        <span className="text-xs text-muted-foreground truncate max-w-xs">
                          {app.deadlineNote}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="shrink-0 h-7 px-2 text-xs text-muted-foreground"
                  onClick={() => toggleDeadlineCompleted(app.id)}
                >
                  {done ? t.tasks.markPending : t.tasks.markDone}
                </Button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
