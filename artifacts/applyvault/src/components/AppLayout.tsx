import { Link, useLocation } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import {
  LayoutDashboard,
  PlusCircle,
  Settings,
  Briefcase,
  CheckSquare,
  Bookmark,
} from "lucide-react";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();
  const { t, language } = useLanguage();

  const navItems = [
    { href: "/", label: t.app.dashboard, icon: LayoutDashboard, exact: true },
    { href: "/new", label: t.app.newApplication, icon: PlusCircle, exact: false },
    { href: "/tasks", label: t.app.tasks, icon: CheckSquare, exact: false },
    { href: "/planned", label: t.app.planned, icon: Bookmark, exact: false },
    { href: "/settings", label: t.app.settings, icon: Settings, exact: false },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <aside className="w-full md:w-56 border-b md:border-b-0 md:border-r border-border bg-card flex flex-col">
        <div className="px-5 py-5 flex items-center gap-2 text-primary font-semibold text-base">
          <Briefcase className="w-5 h-5" />
          {t.app.name}
        </div>
        <nav className="flex-1 px-3 pb-4 space-y-0.5 flex flex-col">
          {navItems.map((item) => {
            const isActive = item.exact
              ? location === item.href
              : location === item.href || location.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md transition-colors text-sm ${
                  isActive
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border text-xs text-muted-foreground text-center">
          {language.toUpperCase()}
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-10 max-w-5xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
