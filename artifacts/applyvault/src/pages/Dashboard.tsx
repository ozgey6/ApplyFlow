import { useState, useMemo } from "react";
import { useApplications } from "@/hooks/use-applications";
import { useLanguage } from "@/hooks/use-language";
import { Link, useLocation } from "wouter";
import { ApplicationStatus } from "@/types/application";
import { StatusBadge } from "@/components/StatusBadge";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Briefcase,
  XCircle,
  CheckCircle2,
  Clock,
  Check,
  Minus,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Card, CardContent } from "@/components/ui/card";

export default function Dashboard() {
  const { applications, isLoaded, deleteApplication } = useApplications();
  const { t } = useLanguage();
  const [, setLocation] = useLocation();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredApps = useMemo(() => {
    return applications
      .filter((app) => {
        const matchesSearch =
          app.companyName.toLowerCase().includes(search.toLowerCase()) ||
          app.position.toLowerCase().includes(search.toLowerCase());
        const matchesStatus =
          statusFilter === "all" || app.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort(
        (a, b) =>
          new Date(b.applicationDate).getTime() -
          new Date(a.applicationDate).getTime()
      );
  }, [applications, search, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: applications.length,
      interviews: applications.filter((a) => a.status === "Mülakat").length,
      rejected: applications.filter((a) => a.status === "Reddedildi").length,
      accepted: applications.filter((a) => a.status === "Kabul edildi").length,
    };
  }, [applications]);

  const handleDelete = () => {
    if (deleteId) {
      deleteApplication(deleteId);
      setDeleteId(null);
    }
  };

  if (!isLoaded) return null;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {t.app.dashboard}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {stats.total === 0
              ? t.dashboard.noApplications
              : `${stats.total} ${t.dashboard.totalApplications.toLowerCase()}`}
          </p>
        </div>
        <Link href="/new">
          <Button className="gap-2" data-testid="button-add-new">
            <Plus className="w-4 h-4" />
            {t.dashboard.addNew}
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-primary/8 text-primary rounded-lg">
              <Briefcase className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                {t.dashboard.totalApplications}
              </p>
              <h3 className="text-xl font-semibold mt-0.5">{stats.total}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                {t.dashboard.interviews}
              </p>
              <h3 className="text-xl font-semibold mt-0.5">
                {stats.interviews}
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-red-50 text-red-500 rounded-lg">
              <XCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                {t.dashboard.rejected}
              </p>
              <h3 className="text-xl font-semibold mt-0.5">
                {stats.rejected}
              </h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-none">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-2.5 bg-green-50 text-green-600 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                {t.dashboard.accepted}
              </p>
              <h3 className="text-xl font-semibold mt-0.5">
                {stats.accepted}
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t.dashboard.searchCompany}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-testid="input-search"
            />
          </div>
          <div className="w-full sm:w-44">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger data-testid="select-status-filter">
                <SelectValue placeholder={t.dashboard.filterStatus} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.dashboard.allStatuses}</SelectItem>
                {(Object.keys(t.status) as ApplicationStatus[]).map(
                  (status) => (
                    <SelectItem key={status} value={status}>
                      {t.status[status]}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="border border-border rounded-lg bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-border">
                <TableHead className="w-[200px] py-3 font-medium">
                  {t.table.company}
                </TableHead>
                <TableHead className="py-3 font-medium">
                  {t.table.position}
                </TableHead>
                <TableHead className="py-3 font-medium">
                  {t.table.status}
                </TableHead>
                <TableHead className="py-3 font-medium">LinkedIn</TableHead>
                <TableHead className="py-3 font-medium">
                  {t.table.email}
                </TableHead>
                <TableHead className="py-3 font-medium text-right">
                  {t.table.actions}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApps.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-32 text-center text-muted-foreground text-sm"
                  >
                    {t.dashboard.noApplications}
                  </TableCell>
                </TableRow>
              ) : (
                filteredApps.map((app) => (
                  <TableRow
                    key={app.id}
                    data-testid={`row-application-${app.id}`}
                    className="cursor-pointer hover:bg-muted/40 border-b border-border/50 last:border-0"
                    onClick={() => setLocation(`/application/${app.id}`)}
                  >
                    <TableCell className="py-4 font-medium">
                      {app.companyName}
                    </TableCell>
                    <TableCell className="py-4 text-muted-foreground">
                      {app.position}
                    </TableCell>
                    <TableCell className="py-4">
                      <StatusBadge status={app.status} />
                    </TableCell>
                    <TableCell className="py-4">
                      <span className="text-sm text-muted-foreground inline-flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <span className="text-xs text-muted-foreground/60">
                            {t.table.hr}
                          </span>
                          {app.linkedinHrContacted ? (
                            <Check className="w-3.5 h-3.5 text-green-600" />
                          ) : (
                            <Minus className="w-3.5 h-3.5 text-muted-foreground/30" />
                          )}
                        </span>
                        <span className="text-muted-foreground/30">·</span>
                        <span className="inline-flex items-center gap-1">
                          <span className="text-xs text-muted-foreground/60">
                            {t.table.team}
                          </span>
                          {app.linkedinTeamContacted ? (
                            <Check className="w-3.5 h-3.5 text-green-600" />
                          ) : (
                            <Minus className="w-3.5 h-3.5 text-muted-foreground/30" />
                          )}
                        </span>
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      {app.emailSent ? (
                        <span className="text-sm text-green-700 bg-green-50 px-2 py-0.5 rounded-full font-medium">
                          {t.table.emailSent}
                        </span>
                      ) : (
                        <span className="text-sm text-muted-foreground/40">
                          —
                        </span>
                      )}
                    </TableCell>
                    <TableCell
                      className="py-4 text-right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-muted-foreground hover:text-foreground"
                          onClick={() => setLocation(`/edit/${app.id}`)}
                          data-testid={`button-edit-${app.id}`}
                        >
                          <Edit className="w-3.5 h-3.5 mr-1" />
                          <span className="text-xs">{t.table.edit}</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-muted-foreground hover:text-destructive"
                          onClick={() => setDeleteId(app.id)}
                          data-testid={`button-delete-${app.id}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.table.delete}</AlertDialogTitle>
            <AlertDialogDescription>
              {t.table.deleteConfirm}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.table.deleteCancel}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              {t.table.deleteConfirmBtn}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
