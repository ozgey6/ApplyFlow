import { useState } from "react";
import { usePlanned } from "@/hooks/use-planned";
import { useApplications } from "@/hooks/use-applications";
import { useLanguage } from "@/hooks/use-language";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { tr, enUS } from "date-fns/locale";
import { Plus, Trash2, ExternalLink, ArrowRight, Calendar, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { toast } from "sonner";
import { PlannedApplication } from "@/types/planned";

interface FormState {
  companyName: string;
  position: string;
  applicationLink: string;
  notes: string;
  plannedDate: string;
}

const emptyForm: FormState = {
  companyName: "",
  position: "",
  applicationLink: "",
  notes: "",
  plannedDate: "",
};

export default function Planned() {
  const { planned, isLoaded, addPlanned, updatePlanned, deletePlanned } = usePlanned();
  const { addApplication } = useApplications();
  const { t, language } = useLanguage();
  const [, setLocation] = useLocation();
  const locale = language === "tr" ? tr : enUS;

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [convertId, setConvertId] = useState<string | null>(null);

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (p: PlannedApplication) => {
    setEditingId(p.id);
    setForm({
      companyName: p.companyName,
      position: p.position,
      applicationLink: p.applicationLink || "",
      notes: p.notes || "",
      plannedDate: p.plannedDate || "",
    });
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.companyName.trim() || !form.position.trim()) return;
    if (editingId) {
      updatePlanned(editingId, form);
    } else {
      addPlanned(form);
    }
    setDialogOpen(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleDelete = () => {
    if (deleteId) {
      deletePlanned(deleteId);
      setDeleteId(null);
    }
  };

  const handleConvert = (p: PlannedApplication) => {
    const newApp = addApplication({
      companyName: p.companyName,
      position: p.position,
      platform: "Diğer",
      applicationDate: new Date().toISOString().split("T")[0],
      status: "Başvuruldu",
      notes: p.notes,
      applicationLink: p.applicationLink,
      linkedinHrContacted: false,
      linkedinTeamContacted: false,
      emailSent: false,
      hasDeadline: false,
    });
    deletePlanned(p.id);
    toast.success(t.planned.convertSuccess);
    setLocation(`/edit/${newApp.id}`);
  };

  if (!isLoaded) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold tracking-tight">{t.planned.title}</h1>
        <Button onClick={openNew} className="gap-2" size="sm" data-testid="button-add-planned">
          <Plus className="w-4 h-4" />
          {t.planned.addNew}
        </Button>
      </div>

      {planned.length === 0 ? (
        <div className="border border-border rounded-lg py-16 text-center">
          <p className="text-sm text-muted-foreground">{t.planned.noPlanned}</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={openNew}>
            {t.planned.addNew}
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          {planned.map((p) => (
            <div
              key={p.id}
              className="flex items-center gap-4 px-5 py-4 rounded-lg border border-border bg-card hover:bg-muted/30 transition-colors"
              data-testid={`planned-row-${p.id}`}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium">{p.companyName}</span>
                  <span className="text-xs text-muted-foreground/50">·</span>
                  <span className="text-sm text-muted-foreground">{p.position}</span>
                  {p.applicationLink && (
                    <a
                      href={p.applicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  {p.plannedDate && (
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(p.plannedDate), "d MMM yyyy", { locale })}
                    </span>
                  )}
                  {p.notes && (
                    <span className="text-xs text-muted-foreground truncate max-w-xs">
                      {p.plannedDate && <span className="mr-1 text-muted-foreground/40">·</span>}
                      {p.notes}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground gap-1"
                  onClick={() => handleConvert(p)}
                  data-testid={`button-convert-${p.id}`}
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  {t.planned.convert}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-foreground"
                  onClick={() => openEdit(p)}
                  data-testid={`button-edit-planned-${p.id}`}
                >
                  <Edit className="w-3.5 h-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => setDeleteId(p.id)}
                  data-testid={`button-delete-planned-${p.id}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-medium">
              {editingId ? t.planned.editTitle : t.planned.newTitle}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs">{t.planned.companyName}</Label>
                <Input
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  placeholder="Acme Corp"
                  data-testid="input-planned-company"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{t.planned.position}</Label>
                <Input
                  value={form.position}
                  onChange={(e) => setForm({ ...form, position: e.target.value })}
                  placeholder="Frontend Dev"
                  data-testid="input-planned-position"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">
                {t.planned.applicationLink}{" "}
                <span className="text-muted-foreground font-normal">(isteğe bağlı)</span>
              </Label>
              <Input
                value={form.applicationLink}
                onChange={(e) => setForm({ ...form, applicationLink: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">
                {t.planned.plannedDate}{" "}
                <span className="text-muted-foreground font-normal">(isteğe bağlı)</span>
              </Label>
              <Input
                type="date"
                value={form.plannedDate}
                onChange={(e) => setForm({ ...form, plannedDate: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">
                {t.planned.notes}{" "}
                <span className="text-muted-foreground font-normal">(isteğe bağlı)</span>
              </Label>
              <Textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="..."
                className="min-h-[70px] resize-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <Button variant="outline" size="sm" onClick={() => setDialogOpen(false)}>
                {t.planned.cancel}
              </Button>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={!form.companyName.trim() || !form.position.trim()}
                data-testid="button-save-planned"
              >
                {t.planned.save}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.planned.delete}</AlertDialogTitle>
            <AlertDialogDescription>{t.planned.deleteConfirm}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.planned.deleteCancel}</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t.planned.deleteConfirmBtn}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
