"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Search,
  Bell,
  Sun,
  Moon,
  Plus,
  ChevronDown,
  LogOut,
  User,
  Settings,
  X,
} from "lucide-react";

// Map route prefixes → human-readable page titles
const routeTitles: Record<string, string> = {
  "/dashboard":    "Dashboard",
  "/transactions": "Transações",
  "/accounts":     "Contas",
  "/cards":        "Cartões",
  "/investments":  "Investimentos",
  "/goals":        "Metas",
  "/reports":      "Relatórios",
  "/ai":           "Assistente IA",
  "/settings":     "Configurações",
};

function getPageTitle(pathname: string): string {
  if (routeTitles[pathname]) return routeTitles[pathname];

  // Longest-prefix match for nested routes (e.g. /transactions/123)
  const key = Object.keys(routeTitles)
    .sort((a, b) => b.length - a.length)
    .find((k) => pathname.startsWith(k + "/"));

  return key ? routeTitles[key] : "FinFamília";
}

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
  notificationCount?: number;
}

export default function Header({
  isDark,
  onThemeToggle,
  notificationCount = 3,
}: HeaderProps) {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  const [searchOpen, setSearchOpen]   = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchValue("");
  };

  return (
    <header className="h-[60px] shrink-0 flex items-center gap-3 px-4 md:px-6 bg-slate-950/80 backdrop-blur-sm border-b border-slate-800/60 z-20 relative">

      {/* ─── Page title / mobile search input ─────────── */}
      <div className="flex-1 min-w-0">
        {searchOpen ? (
          // Mobile search bar (expanded)
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex-1 flex items-center gap-2 bg-slate-800/80 rounded-lg px-3 py-2 border border-slate-700/60 focus-within:border-violet-500/60 transition-colors">
              <Search className="w-4 h-4 text-slate-500 shrink-0" />
              <input
                autoFocus
                type="text"
                placeholder="Pesquisar..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none min-w-0"
              />
            </div>
            <button
              onClick={closeSearch}
              className="p-1.5 text-slate-400 hover:text-slate-200 transition-colors"
              aria-label="Fechar pesquisa"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <h1 className="text-slate-100 font-semibold text-lg leading-tight truncate">
            {pageTitle}
          </h1>
        )}
      </div>

      {/* ─── Desktop search bar ────────────────────────── */}
      <div className="hidden md:flex items-center gap-2 bg-slate-800/60 rounded-lg px-3 py-2 border border-slate-700/50 focus-within:border-violet-500/60 transition-colors w-[220px] lg:w-[280px]">
        <Search className="w-4 h-4 text-slate-500 shrink-0" />
        <input
          type="text"
          placeholder="Pesquisar..."
          className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 outline-none min-w-0"
        />
      </div>

      {/* ─── Action buttons ────────────────────────────── */}
      <div className="flex items-center gap-1.5 shrink-0">

        {/* Mobile search toggle (only shown when not in search mode) */}
        {!searchOpen && (
          <button
            onClick={() => setSearchOpen(true)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 transition-colors"
            aria-label="Abrir pesquisa"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        {/* Theme toggle */}
        <button
          onClick={onThemeToggle}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 transition-colors"
          aria-label={isDark ? "Ativar modo claro" : "Ativar modo escuro"}
          title={isDark ? "Modo claro" : "Modo escuro"}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notification bell with badge */}
        <button
          className="relative w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 transition-colors"
          aria-label={`${notificationCount} notificações`}
          title="Notificações"
        >
          <Bell className="w-4 h-4" />
          {notificationCount > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] rounded-full bg-violet-500 text-white text-[10px] font-bold flex items-center justify-center leading-none px-0.5">
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
        </button>

        {/* Quick add — desktop label visible on lg+ */}
        <button
          className="hidden sm:flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-3 py-2 rounded-lg transition-colors duration-150 shadow-lg shadow-violet-900/30"
          aria-label="Adicionar transação"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden lg:inline">Adicionar</span>
        </button>

        {/* Quick add — icon-only on mobile */}
        <button
          className="sm:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors shadow-lg shadow-violet-900/30"
          aria-label="Adicionar transação"
        >
          <Plus className="w-4 h-4" />
        </button>

        {/* ─── User avatar dropdown ─────────────────────── */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen((v) => !v)}
            className="flex items-center gap-2 ml-1 rounded-lg p-1.5 hover:bg-slate-800/70 transition-colors group"
            aria-label="Menu do usuário"
            aria-expanded={dropdownOpen}
            aria-haspopup="menu"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white text-xs font-semibold shrink-0 select-none">
              G
            </div>
            <ChevronDown
              className={[
                "w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300",
                "transition-transform duration-200",
                dropdownOpen ? "rotate-180" : "",
              ].join(" ")}
            />
          </button>

          {dropdownOpen && (
            <>
              {/* Transparent overlay to close on outside click */}
              <div
                className="fixed inset-0 z-30"
                aria-hidden="true"
                onClick={() => setDropdownOpen(false)}
              />

              {/* Dropdown menu */}
              <div
                role="menu"
                className="absolute right-0 top-full mt-2 w-52 z-40 bg-slate-900 border border-slate-700/60 rounded-xl shadow-2xl shadow-black/40 overflow-hidden"
              >
                {/* User info header */}
                <div className="px-4 py-3 border-b border-slate-800">
                  <p className="text-slate-200 text-sm font-medium truncate">Gustavo</p>
                  <p className="text-slate-500 text-xs truncate">medeirosgustavofg@gmail.com</p>
                </div>

                {/* Menu items */}
                <div className="py-1.5">
                  <button
                    role="menuitem"
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800/70 transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-500 shrink-0" />
                    Perfil
                  </button>
                  <button
                    role="menuitem"
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800/70 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-slate-500 shrink-0" />
                    Configurações
                  </button>
                </div>

                <div className="border-t border-slate-800 py-1.5">
                  <button
                    role="menuitem"
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-colors"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    Sair
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
