"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ExternalLink, LayoutDashboard, Search, Sparkles } from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/search", label: "Search", icon: Search },
  { href: "/alerts", label: "Alerts", icon: Bell, badge: "2" },
  { href: "/aakarshan", label: "Aakarshan", icon: Sparkles }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-[240px] flex-col justify-between border-r border-border bg-background px-4 py-6">
      <div>
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <p className="text-sm font-semibold tracking-wide text-accent">FIM</p>
          </div>
          <p className="mt-2 text-xs text-text-muted">Founder Intelligence</p>
        </div>

        <nav className="space-y-1">
          {navItems.map(({ href, label, icon: Icon, badge }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center justify-between rounded-button border-l-2 px-3 py-2 text-sm transition-colors ${
                  active
                    ? "border-l-accent bg-white/5 text-text-primary"
                    : "border-l-transparent text-text-secondary hover:bg-white/5 hover:text-text-primary"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon size={16} />
                  {label}
                </span>
                {badge ? <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-semibold text-white">{badge}</span> : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2 text-xs text-text-muted">
        <span>Built by Goyal</span>
        <ExternalLink size={12} />
      </div>
    </aside>
  );
}
