"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Building2,
  CreditCard,
  TrendingUp,
  Target,
  BarChart3,
  Sparkles,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { label: "Dashboard",     href: "/dashboard",    icon: LayoutDashboard },
  { label: "Transações",    href: "/transactions", icon: ArrowLeftRight  },
  { label: "Contas",        href: "/accounts",     icon: Building2       },
  { label: "Cartões",       href: "/cards",        icon: CreditCard      },
  { label: "Investimentos", href: "/investments",  icon: TrendingUp      },
  { label: "Metas",         href: "/goals",        icon: Target          },
  { label: "Relatórios",    href: "/reports",      icon: BarChart3       },
  { label: "Assistente IA", href: "/ai",           icon: Sparkles        },
] as const;

const settingsItem = { label: "Configurações", href: "/settings", icon: Settings } as const;

function NavLink({
  href,
  label,
  icon: Icon,
  active,
  collapsed,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Link
      href={href}
      title={collapsed ? label : undefined}
      className={[
        "group relative flex items-center rounded-lg py-2.5 text-sm font-medium",
        "transition-all duration-150",
        collapsed ? "w-full justify-center px-0" : "gap-3 px-3",
        active
          ? "bg-violet-600/20 text-violet-300 shadow-inner"
          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70",
      ].join(" ")}
    >
      {/* Left active indicator bar */}
      {active && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-violet-500 rounded-r-full" />
      )}

      <Icon
        className={[
          "shrink-0 w-[18px] h-[18px] transition-colors duration-150",
          active ? "text-violet-400" : "text-slate-500 group-hover:text-slate-300",
        ].join(" ")}
      />

      {!collapsed && <span className="truncate">{label}</span>}

      {/* Tooltip — only shown when sidebar is collapsed */}
      {collapsed && (
        <span
          className={[
            "pointer-events-none absolute left-full ml-3 z-50",
            "whitespace-nowrap rounded-md bg-slate-800 border border-slate-700",
            "px-2.5 py-1.5 text-xs font-medium text-slate-200 shadow-xl",
            "opacity-0 translate-x-1",
            "group-hover:opacity-100 group-hover:translate-x-0",
            "transition-all duration-150",
          ].join(" ")}
        >
          {label}
        </span>
      )}
    </Link>
  );
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <aside
      className={[
        "hidden md:flex flex-col h-full",
        "bg-gradient-to-b from-slate-900 to-slate-950",
        "border-r border-slate-800/60",
        "transition-all duration-300 ease-in-out",
        "relative shrink-0",
        collapsed ? "w-[68px]" : "w-[240px]",
      ].join(" ")}
    >
      {/* Collapse / expand toggle button */}
      <button
        onClick={onToggle}
        aria-label={collapsed ? "Expandir barra lateral" : "Recolher barra lateral"}
        className={[
          "absolute -right-3 top-[72px] z-10",
          "w-6 h-6 rounded-full",
          "bg-slate-700 border border-slate-600",
          "flex items-center justify-center",
          "text-slate-300 hover:text-white",
          "hover:bg-violet-600 hover:border-violet-500",
          "transition-all duration-200 shadow-lg",
        ].join(" ")}
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3" />
        ) : (
          <ChevronLeft className="w-3 h-3" />
        )}
      </button>

      {/* ─── Brand / Logo ─────────────────────────────── */}
      <div
        className={[
          "flex items-center gap-3 border-b border-slate-800/60",
          collapsed ? "justify-center px-0 py-5" : "px-4 py-5",
        ].join(" ")}
      >
        {/* Logomark */}
        <div className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg shadow-violet-900/40">
          <span className="text-white font-bold text-base leading-none select-none">F</span>
        </div>

        {/* Brand name — hidden when collapsed */}
        {!collapsed && (
          <div className="flex flex-col min-w-0">
            <span className="text-white font-bold text-[15px] leading-tight tracking-tight truncate">
              FinFamília
            </span>
            <span className="text-slate-400 text-[11px] leading-tight truncate">
              Controle financeiro
            </span>
          </div>
        )}
      </div>

      {/* ─── Main navigation ──────────────────────────── */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4 [scrollbar-width:thin] [scrollbar-color:theme(colors.slate.700)_transparent]">
        <ul className="flex flex-col gap-0.5 px-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                label={item.label}
                icon={item.icon}
                active={isActive(item.href)}
                collapsed={collapsed}
              />
            </li>
          ))}
        </ul>

        {/* Divider before settings */}
        <div className="my-3 mx-4 border-t border-slate-800/60" />

        <ul className="flex flex-col gap-0.5 px-2">
          <li>
            <NavLink
              href={settingsItem.href}
              label={settingsItem.label}
              icon={settingsItem.icon}
              active={isActive(settingsItem.href)}
              collapsed={collapsed}
            />
          </li>
        </ul>
      </nav>

      {/* ─── User profile section ─────────────────────── */}
      <div className="border-t border-slate-800/60 p-3 bg-slate-950/50">
        <div
          className={[
            "flex items-center gap-3 rounded-lg p-2",
            "hover:bg-slate-800/60 transition-colors duration-150 cursor-pointer group",
            collapsed ? "justify-center" : "",
          ].join(" ")}
        >
          {/* Avatar */}
          <div className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white text-sm font-semibold select-none">
            G
          </div>

          {/* Name & email — hidden when collapsed */}
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-slate-200 text-sm font-medium truncate leading-tight">
                Gustavo
              </p>
              <p className="text-slate-500 text-[11px] truncate leading-tight">
                medeirosgustavofg@gmail.com
              </p>
            </div>
          )}

          {/* Logout icon — revealed on hover */}
          {!collapsed && (
            <button
              className="shrink-0 p-1 rounded text-slate-600 hover:text-slate-300 hover:bg-slate-700 transition-colors duration-150 opacity-0 group-hover:opacity-100"
              aria-label="Sair"
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Collapsed-only logout button */}
        {collapsed && (
          <button
            className="mt-1 w-full flex justify-center p-2 rounded-lg text-slate-600 hover:text-slate-300 hover:bg-slate-800/60 transition-colors duration-150"
            aria-label="Sair"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
