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
  Check,
  X,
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

/* ── Password strength helpers ── */
interface StrengthRule {
  label: string;
  test: (pw: string) => boolean;
}

const strengthRules: StrengthRule[] = [
  { label: "Mínimo 8 caracteres", test: (pw) => pw.length >= 8 },
  { label: "Letra maiúscula", test: (pw) => /[A-Z]/.test(pw) },
  { label: "Letra minúscula", test: (pw) => /[a-z]/.test(pw) },
  { label: "Número", test: (pw) => /\d/.test(pw) },
  { label: "Caractere especial", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

function getStrengthScore(pw: string): number {
  return strengthRules.filter((r) => r.test(pw)).length;
}

function getStrengthLabel(score: number): { label: string; color: string } {
  if (score <= 1) return { label: "Muito fraca", color: "#EF4444" };
  if (score === 2) return { label: "Fraca", color: "#F97316" };
  if (score === 3) return { label: "Razoável", color: "#EAB308" };
  if (score === 4) return { label: "Forte", color: "#22C55E" };
  return { label: "Muito forte", color: "#10B981" };
}

function PasswordStrengthBar({ password }: { password: string }) {
  if (!password) return null;

  const score = getStrengthScore(password);
  const { label, color } = getStrengthLabel(score);

  return (
    <div className="mt-2 space-y-2">
      {/* Bar */}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition-all duration-300"
            style={{
              backgroundColor: i <= score ? color : "var(--border-color)",
            }}
          />
        ))}
      </div>
      {/* Label */}
      <p className="text-xs font-medium" style={{ color }}>
        {label}
      </p>
      {/* Rules */}
      <ul className="space-y-1">
        {strengthRules.map((rule) => {
          const passed = rule.test(password);
          return (
            <li
              key={rule.label}
              className="flex items-center gap-1.5 text-xs"
              style={{ color: passed ? "#22C55E" : "var(--text-secondary)" }}
            >
              {passed ? (
                <Check className="h-3 w-3 shrink-0" />
              ) : (
                <X className="h-3 w-3 shrink-0 opacity-40" />
              )}
              {rule.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const next: Record<string, string> = {};

    if (!fullName.trim()) next.fullName = "Nome completo é obrigatório.";
    else if (fullName.trim().split(" ").length < 2)
      next.fullName = "Informe seu nome e sobrenome.";

    if (!email) next.email = "E-mail é obrigatório.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Informe um e-mail válido.";

    if (!password) next.password = "Senha é obrigatória.";
    else if (getStrengthScore(password) < 3)
      next.password = "Escolha uma senha mais segura.";

    if (!confirmPassword) next.confirmPassword = "Confirme sua senha.";
    else if (password !== confirmPassword)
      next.confirmPassword = "As senhas não coincidem.";

    if (!acceptedTerms) next.terms = "Você deve aceitar os termos para continuar.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulated account creation delay
    await new Promise((res) => setTimeout(res, 1100));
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
            Comece sua jornada{" "}
            <span className="text-violet-300">financeira</span> hoje
          </h1>
          <p className="text-lg text-violet-200/80 leading-relaxed max-w-md">
            Crie sua conta gratuitamente e tenha acesso a todas as ferramentas
            para transformar a saúde financeira da sua família.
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

      {/* ─── Right: Register form ─────────────────────── */}
      <div
        className="flex flex-1 flex-col items-center justify-center px-6 py-10 sm:px-10 lg:px-14 xl:px-20 relative overflow-y-auto"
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
              Crie sua conta
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              É grátis e leva menos de 2 minutos
            </p>
          </div>

          {/* Register form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Nome completo */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Nome completo
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="João da Silva"
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                style={{
                  backgroundColor: "var(--bg-tertiary)",
                  borderColor: errors.fullName ? "#EF4444" : "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-500">{errors.fullName}</p>
              )}
            </div>

            {/* E-mail */}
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
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none focus:ring-2"
                style={{
                  backgroundColor: "var(--bg-tertiary)",
                  borderColor: errors.email ? "#EF4444" : "var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Senha */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border px-3.5 py-2.5 pr-10 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "var(--bg-tertiary)",
                    borderColor: errors.password ? "#EF4444" : "var(--border-color)",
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
              {errors.password && (
                <p className="mt-1 text-xs text-red-500">{errors.password}</p>
              )}
              {/* Password strength indicator */}
              <PasswordStrengthBar password={password} />
            </div>

            {/* Confirmar senha */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Confirmar senha
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border px-3.5 py-2.5 pr-10 text-sm outline-none focus:ring-2"
                  style={{
                    backgroundColor: "var(--bg-tertiary)",
                    borderColor:
                      errors.confirmPassword ? "#EF4444" : "var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
                <button
                  type="button"
                  aria-label={
                    showConfirmPassword ? "Ocultar senha" : "Mostrar senha"
                  }
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {/* Live match indicator */}
              {confirmPassword && password && (
                <p
                  className="mt-1 flex items-center gap-1 text-xs"
                  style={{
                    color:
                      password === confirmPassword ? "#22C55E" : "#EF4444",
                  }}
                >
                  {password === confirmPassword ? (
                    <>
                      <Check className="h-3 w-3" /> Senhas coincidem
                    </>
                  ) : (
                    <>
                      <X className="h-3 w-3" /> Senhas não coincidem
                    </>
                  )}
                </p>
              )}
              {errors.confirmPassword && !confirmPassword && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Aceitar termos */}
            <div className="space-y-1">
              <div className="flex items-start gap-2">
                <input
                  id="terms"
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 h-4 w-4 cursor-pointer rounded accent-violet-600"
                />
                <label
                  htmlFor="terms"
                  className="cursor-pointer text-sm leading-snug select-none"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Concordo com os{" "}
                  <Link
                    href="/termos"
                    className="font-medium hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    Termos de Uso
                  </Link>{" "}
                  e a{" "}
                  <Link
                    href="/privacidade"
                    className="font-medium hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    Política de Privacidade
                  </Link>
                </label>
              </div>
              {errors.terms && (
                <p className="text-xs text-red-500">{errors.terms}</p>
              )}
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
                  Criando conta…
                </span>
              ) : (
                "Criar conta"
              )}
            </button>
          </form>

          {/* Sign in link */}
          <p
            className="mt-8 text-center text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            Já tem uma conta?{" "}
            <Link
              href="/login"
              className="font-semibold hover:underline"
              style={{ color: "var(--accent)" }}
            >
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
