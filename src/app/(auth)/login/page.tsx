"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Moon,
  Sun,
  TrendingUp,
  ShieldCheck,
  BarChart3,
  Users,
  Sparkles,
} from "lucide-react";
import { useTheme } from "@/lib/theme-provider";

/* ── Feature list shown on the left branding panel ── */
const features = [
  {
    icon: BarChart3,
    title: "Visão financeira completa",
    description: "Dashboards intuitivos com todos os seus dados em tempo real.",
  },
  {
    icon: TrendingUp,
    title: "Metas e investimentos",
    description: "Defina objetivos e acompanhe seu crescimento patrimonial.",
  },
  {
    icon: Users,
    title: "Finanças em família",
    description: "Compartilhe o controle financeiro com toda a família.",
  },
  {
    icon: ShieldCheck,
    title: "Segurança em primeiro lugar",
    description: "Seus dados protegidos com criptografia de ponta.",
  },
];

/* ── Google icon SVG ── */
function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

/* ── Apple icon SVG ── */
function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.56-1.32 3.1-2.54 3.99zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Por favor, preencha todos os campos.");
      return;
    }

    setIsLoading(true);
    // Simulated authentication delay
    await new Promise((res) => setTimeout(res, 900));
    setIsLoading(false);
    router.push("/dashboard");
  }

  const isDark = theme === "dark";

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      {/* ─── Left: Branding panel ─────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] flex-col justify-between p-10 xl:p-14 relative overflow-hidden bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900">
        {/* Background decorative blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-400/10 blur-3xl"
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3 animate-fade-in">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
            <Sparkles className="h-5 w-5 text-violet-300" />
          </div>
          <span className="text-2xl font-bold text-white tracking-tight">
            Fin<span className="text-violet-300">Família</span>
          </span>
        </div>

        {/* Hero copy */}
        <div className="relative z-10 space-y-6 animate-slide-up animation-delay-100">
          <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
            Controle suas finanças com{" "}
            <span className="text-violet-300">inteligência</span>
          </h1>
          <p className="text-lg text-violet-200/80 leading-relaxed max-w-md">
            Uma plataforma completa para você e sua família organizarem o
            dinheiro, alcançarem metas e construírem um futuro financeiro sólido.
          </p>
        </div>

        {/* Feature list */}
        <div className="relative z-10 space-y-4 animate-slide-up animation-delay-200">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 border border-white/10">
                <Icon className="h-4 w-4 text-violet-300" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-violet-300/70 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <p className="relative z-10 text-xs text-violet-400/60 animate-fade-in animation-delay-300">
          © 2025 FinFamília · Controle financeiro inteligente
        </p>
      </div>

      {/* ─── Right: Login form ────────────────────────── */}
      <div
        className="flex flex-1 flex-col items-center justify-center px-6 py-10 sm:px-10 lg:px-14 xl:px-20 relative"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      >
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Alternar tema"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border transition-colors"
          style={{
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
          }}
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Mobile logo */}
        <div className="mb-8 flex items-center gap-2 lg:hidden animate-fade-in">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ backgroundColor: "var(--accent)" }}
          >
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span
            className="text-xl font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            Fin<span style={{ color: "var(--accent)" }}>Família</span>
          </span>
        </div>

        <div className="w-full max-w-sm animate-scale-in">
          {/* Heading */}
          <div className="mb-8">
            <h2
              className="text-2xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Bem-vindo de volta
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              Entre na sua conta para continuar
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400 animate-slide-up">
              {error}
            </div>
          )}

          {/* Login form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                E-mail
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                style={{
                  backgroundColor: "var(--bg-tertiary)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-primary)",
                  // @ts-expect-error -- CSS variable
                  "--tw-ring-color": "var(--accent)",
                }}
              />
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Senha
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium hover:underline"
                  style={{ color: "var(--accent)" }}
                >
                  Esqueci minha senha
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full rounded-lg border px-3.5 py-2.5 pr-10 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "var(--bg-tertiary)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 cursor-pointer rounded accent-violet-600"
              />
              <label
                htmlFor="remember"
                className="cursor-pointer text-sm select-none"
                style={{ color: "var(--text-secondary)" }}
              >
                Lembrar de mim
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="relative w-full overflow-hidden rounded-lg py-2.5 text-sm font-semibold text-white shadow-md transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
              style={{
                background:
                  "linear-gradient(135deg, #7C3AED 0%, #6D28D9 50%, #5B21B6 100%)",
                boxShadow: "0 4px 15px rgba(124, 58, 237, 0.35)",
              }}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="h-4 w-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Entrando…
                </span>
              ) : (
                "Entrar"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div
              className="h-px flex-1"
              style={{ backgroundColor: "var(--border-color)" }}
            />
            <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
              ou continue com
            </span>
            <div
              className="h-px flex-1"
              style={{ backgroundColor: "var(--border-color)" }}
            />
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors hover:opacity-80"
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: "var(--bg-tertiary)",
                color: "var(--text-primary)",
              }}
            >
              <GoogleIcon />
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-lg border py-2.5 text-sm font-medium transition-colors hover:opacity-80"
              style={{
                borderColor: "var(--border-color)",
                backgroundColor: "var(--bg-tertiary)",
                color: "var(--text-primary)",
              }}
            >
              <AppleIcon />
              Apple
            </button>
          </div>

          {/* Sign up link */}
          <p
            className="mt-8 text-center text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Não tem uma conta?{" "}
            <Link
              href="/register"
              className="font-semibold hover:underline"
              style={{ color: "var(--accent)" }}
            >
              Criar conta
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
