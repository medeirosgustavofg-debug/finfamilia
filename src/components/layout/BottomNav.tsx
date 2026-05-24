"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Building2,
  TrendingUp,
  Target,
} from "lucide-react";

// Five primary tabs — most important destinations for mobile users
const tabs = [
  { label: "Dashboard",    href: "/dashboard",    icon: LayoutDashboard },
  { label: "Transações",   href: "/transactions", icon: ArrowLeftRight  },
  { label: "Contas",       href: "/accounts",     icon: Building2       },
  { label: "Investimentos", href: "/investments", icon: TrendingUp      },
  { label: "Metas",        href: "/goals",        icon: Target          },
] as const;

export default function BottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");

  return (
    <nav
      // sm:hidden keeps the nav off desktop; it sits fixed at the bottom on mobile
      className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-slate-900/80 backdrop-blur-xl border-t border-slate-800/60 shadow-[0_-4px_24px_rgba(0,0,0,0.4)]"
      // Honour iOS safe-area / notch inset
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      aria-label="Navegação principal"
    >
      <ul className="flex items-stretch h-16">
        {tabs.map((tab) => {
          const active = isActive(tab.href);
          const Icon   = tab.icon;

          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className="relative flex flex-col items-center justify-center h-full gap-1 px-1 transition-colors duration-150 group"
              >
                {/* Pill background behind active icon */}
                {active && (
                  <span className="absolute top-2 w-10 h-10 rounded-xl bg-violet-600/20" />
                )}

                {/* Top-edge accent line for active tab */}
                {active && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-b-full bg-violet-500" />
                )}

                <Icon
                  className={[
                    "relative z-10 w-5 h-5 transition-all duration-150",
                    active
                      ? "text-violet-400 scale-110"
                      : "text-slate-500 group-hover:text-slate-300 group-active:scale-95",
                  ].join(" ")}
                />

                <span
                  className={[
                    "relative z-10 text-[10px] font-medium leading-tight text-center transition-colors duration-150",
                    active ? "text-violet-300" : "text-slate-500 group-hover:text-slate-300",
                  ].join(" ")}
                >
                  {tab.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
