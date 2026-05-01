import { Link, useLocation } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { LayoutDashboard, PlusCircle, Settings, Briefcase } from "lucide-react";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [location] = useLocation();
  const { t, language } = useLanguage();

  const navItems = [
    { href: "/", label: t.app.dashboard, icon: LayoutDashboard },
    { href: "/new", label: t.app.newApplication, icon: PlusCircle },
    { href: "/settings", label: t.app.settings, icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-border bg-card flex flex-col">
        <div className="p-6 flex items-center gap-2 text-primary font-semibold text-lg">
          <Briefcase className="w-6 h-6" />
          {t.app.name}
        </div>
        <nav className="flex-1 px-4 pb-4 space-y-1 flex flex-col">
          {navItems.map((item) => {
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors text-sm font-medium ${isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                <item.icon className="w-4 h-4" />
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
        <div className="p-6 md:p-10 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
