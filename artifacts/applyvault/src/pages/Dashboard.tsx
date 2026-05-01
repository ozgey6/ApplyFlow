import { useState, useMemo } from "react";
import { useApplications } from "@/hooks/use-applications";
import { useLanguage } from "@/hooks/use-language";
import { Link, useLocation } from "wouter";
import { ApplicationStatus } from "@/types/application";
import { StatusBadge } from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr, enUS } from "date-fns/locale";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Briefcase, 
  Building, 
  XCircle, 
  CheckCircle2,
  Clock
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  const { t, language } = useLanguage();
  const [, setLocation] = useLocation();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredApps = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = app.companyName.toLowerCase().includes(search.toLowerCase()) || 
                            app.position.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "all" || app.status === statusFilter;
      return matchesSearch && matchesStatus;
    }).sort((a, b) => new Date(b.applicationDate).getTime() - new Date(a.applicationDate).getTime());
  }, [applications, search, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: applications.length,
      interviews: applications.filter(a => a.status === "Mülakat").length,
      rejected: applications.filter(a => a.status === "Reddedildi").length,
      accepted: applications.filter(a => a.status === "Kabul edildi").length,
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
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{t.app.dashboard}</h1>
          <p className="text-muted-foreground mt-1">
            {stats.total === 0 ? t.dashboard.noApplications : `${stats.total} application${stats.total !== 1 ? 's' : ''} tracked`}
          </p>
        </div>
        <Link href="/new">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            {t.dashboard.addNew}
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.dashboard.totalApplications}</p>
              <h3 className="text-2xl font-bold">{stats.total}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.dashboard.interviews}</p>
              <h3 className="text-2xl font-bold">{stats.interviews}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-lg">
              <XCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.dashboard.rejected}</p>
              <h3 className="text-2xl font-bold">{stats.rejected}</h3>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-lg">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.dashboard.accepted}</p>
              <h3 className="text-2xl font-bold">{stats.accepted}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder={t.dashboard.searchCompany} 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="w-full sm:w-48">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder={t.dashboard.filterStatus} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.dashboard.allStatuses}</SelectItem>
                {(Object.keys(t.status) as ApplicationStatus[]).map(status => (
                  <SelectItem key={status} value={status}>{t.status[status]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="border border-border rounded-lg bg-card overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[200px]">{t.table.company}</TableHead>
                <TableHead>{t.table.position}</TableHead>
                <TableHead>{t.table.date}</TableHead>
                <TableHead>{t.table.platform}</TableHead>
                <TableHead>{t.table.status}</TableHead>
                <TableHead className="text-center">{t.table.hr}</TableHead>
                <TableHead className="text-center">{t.table.team}</TableHead>
                <TableHead className="text-center">{t.table.email}</TableHead>
                <TableHead className="text-right">{t.table.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApps.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                    {t.dashboard.noApplications}
                  </TableCell>
                </TableRow>
              ) : (
                filteredApps.map(app => (
                  <TableRow key={app.id} className="cursor-pointer group" onClick={() => setLocation(`/application/${app.id}`)}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4 text-muted-foreground" />
                        {app.companyName}
                      </div>
                    </TableCell>
                    <TableCell>{app.position}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {format(new Date(app.applicationDate), 'MMM d, yyyy', { locale: language === 'tr' ? tr : enUS })}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{t.platforms[app.platform]}</TableCell>
                    <TableCell><StatusBadge status={app.status} /></TableCell>
                    <TableCell className="text-center">
                      {app.linkedinHrContacted ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                    </TableCell>
                    <TableCell className="text-center">
                      {app.linkedinTeamContacted ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                    </TableCell>
                    <TableCell className="text-center">
                      {app.emailSent ? <Check className="w-4 h-4 text-green-600 mx-auto" /> : <X className="w-4 h-4 text-muted-foreground/30 mx-auto" />}
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setLocation(`/application/${app.id}`)}>
                            {t.table.viewDetails}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setLocation(`/edit/${app.id}`)}>
                            <Edit className="w-4 h-4 mr-2" />
                            {t.table.edit}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setDeleteId(app.id)} className="text-destructive focus:text-destructive">
                            <Trash2 className="w-4 h-4 mr-2" />
                            {t.table.delete}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.table.delete}</AlertDialogTitle>
            <AlertDialogDescription>
              {t.table.deleteConfirm}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.table.deleteCancel}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {t.table.deleteConfirmBtn}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
