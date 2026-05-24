"use client";

import { useState } from "react";
import {
  User,
  Shield,
  Bell,
  Palette,
  Database,
  Save,
  Eye,
  EyeOff,
  Smartphone,
  Key,
  Download,
  Trash2,
  Upload,
  Globe,
  Moon,
  Sun,
  Monitor,
  ChevronRight,
  Check,
} from "lucide-react";
import { useTheme } from "@/lib/theme-provider";

const TABS = [
  { id: "profile", label: "Perfil", icon: User },
  { id: "security", label: "Segurança", icon: Shield },
  { id: "notifications", label: "Notificações", icon: Bell },
  { id: "appearance", label: "Aparência", icon: Palette },
  { id: "data", label: "Dados", icon: Database },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${checked ? "bg-violet-600" : "bg-slate-700"}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${checked ? "translate-x-5" : "translate-x-0"}`}
      />
    </button>
  );
}

function SettingRow({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-slate-800/60 last:border-0">
      <div className="min-w-0">
        <p className="text-slate-200 text-sm font-medium">{label}</p>
        {description && <p className="text-slate-500 text-xs mt-0.5">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function ProfileTab() {
  const [showSaved, setShowSaved] = useState(false);
  const handleSave = () => {
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2500);
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white text-2xl font-bold shrink-0">
          G
        </div>
        <div>
          <p className="text-slate-200 font-semibold">Gustavo Medeiros</p>
          <p className="text-slate-500 text-sm">medeirosgustavofg@gmail.com</p>
          <button className="mt-2 text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 transition-colors">
            <Upload className="w-3 h-3" /> Alterar foto
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { label: "Nome completo", value: "Gustavo Medeiros Ferreira" },
          { label: "E-mail", value: "medeirosgustavofg@gmail.com" },
          { label: "Telefone", value: "(11) 98765-4321" },
          { label: "CPF", value: "•••.•••.•••-••" },
          { label: "Data de nascimento", value: "15/03/1990" },
          { label: "Cidade", value: "São Paulo, SP" },
        ].map((f) => (
          <div key={f.label}>
            <label className="text-slate-400 text-xs block mb-1.5">{f.label}</label>
            <input
              defaultValue={f.value}
              className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-3 py-2.5 outline-none focus:border-violet-500 transition-colors"
            />
          </div>
        ))}
      </div>
      <button
        onClick={handleSave}
        className={`flex items-center gap-2 text-sm font-medium px-5 py-2.5 rounded-xl transition-all ${showSaved ? "bg-emerald-600 text-white" : "bg-violet-600 hover:bg-violet-500 text-white"}`}
      >
        {showSaved ? <><Check className="w-4 h-4" /> Salvo!</> : <><Save className="w-4 h-4" /> Salvar alterações</>}
      </button>
    </div>
  );
}

function SecurityTab() {
  const [showPass, setShowPass] = useState(false);
  const [mfa, setMfa] = useState(true);
  const [biometric, setBiometric] = useState(false);
  const [sessionAlerts, setSessionAlerts] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-slate-200 font-semibold mb-3">Alterar senha</h3>
        <div className="space-y-3 max-w-sm">
          {["Senha atual", "Nova senha", "Confirmar nova senha"].map((label) => (
            <div key={label}>
              <label className="text-slate-400 text-xs block mb-1.5">{label}</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-3 py-2.5 pr-10 outline-none focus:border-violet-500 transition-colors"
                />
                <button
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
          <button className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors">
            Atualizar senha
          </button>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-5">
        <h3 className="text-slate-200 font-semibold mb-1">Segurança avançada</h3>
        <div>
          <SettingRow label="Autenticação de 2 fatores (MFA)" description="Proteja sua conta com um segundo fator de autenticação">
            <Toggle checked={mfa} onChange={setMfa} />
          </SettingRow>
          <SettingRow label="Login com biometria" description="Use impressão digital ou Face ID para acessar o app">
            <Toggle checked={biometric} onChange={setBiometric} />
          </SettingRow>
          <SettingRow label="Alertas de sessão" description="Receba notificação quando sua conta for acessada em novo dispositivo">
            <Toggle checked={sessionAlerts} onChange={setSessionAlerts} />
          </SettingRow>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-5">
        <h3 className="text-slate-200 font-semibold mb-3">Sessões ativas</h3>
        {[
          { device: "Chrome — MacBook Pro", location: "São Paulo, SP", current: true },
          { device: "Safari — iPhone 15", location: "São Paulo, SP", current: false },
        ].map((s) => (
          <div key={s.device} className="flex items-center justify-between py-3 border-b border-slate-800/60 last:border-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center">
                {s.device.includes("iPhone") ? <Smartphone className="w-4 h-4 text-slate-400" /> : <Monitor className="w-4 h-4 text-slate-400" />}
              </div>
              <div>
                <p className="text-slate-200 text-sm">{s.device}</p>
                <p className="text-slate-500 text-xs">{s.location} {s.current && <span className="text-emerald-400 ml-1">• Esta sessão</span>}</p>
              </div>
            </div>
            {!s.current && (
              <button className="text-red-400 hover:text-red-300 text-xs font-medium transition-colors">Encerrar</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationsTab() {
  const [settings, setSettings] = useState({
    billDue: true, goalReached: true, unusualSpending: true,
    weeklySummary: true, monthlySummary: true, investmentAlert: false,
    newLogin: true, marketingEmails: false,
  });
  type NotifKey = keyof typeof settings;
  const toggle = (key: NotifKey) => setSettings((s) => ({ ...s, [key]: !s[key] }));
  const items: Array<{ key: NotifKey; label: string; desc: string }> = [
    { key: "billDue", label: "Faturas próximas do vencimento", desc: "Alertas 7, 3 e 1 dia antes do vencimento" },
    { key: "goalReached", label: "Meta financeira atingida", desc: "Comemore quando alcançar uma meta" },
    { key: "unusualSpending", label: "Gastos incomuns detectados", desc: "IA identifica padrões fora do normal" },
    { key: "weeklySummary", label: "Resumo semanal", desc: "Toda segunda-feira com o resumo da semana anterior" },
    { key: "monthlySummary", label: "Relatório mensal", desc: "No primeiro dia do mês com análise completa" },
    { key: "investmentAlert", label: "Alertas de investimentos", desc: "Variações acima de 5% nos seus ativos" },
    { key: "newLogin", label: "Novo acesso à conta", desc: "Notificação de login em novo dispositivo" },
    { key: "marketingEmails", label: "E-mails de novidades", desc: "Dicas financeiras e novidades do FinFamília" },
  ];
  return (
    <div>
      {items.map((item) => (
        <SettingRow key={item.key} label={item.label} description={item.desc}>
          <Toggle checked={settings[item.key]} onChange={() => toggle(item.key)} />
        </SettingRow>
      ))}
    </div>
  );
}

function AppearanceTab() {
  const { theme, setTheme } = useTheme();
  const [currency, setCurrency] = useState("BRL");
  const [dateFormat, setDateFormat] = useState("dd/mm/yyyy");
  const [language, setLanguage] = useState("pt-BR");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-slate-200 font-semibold mb-3">Tema</p>
        <div className="flex gap-3">
          {[
            { id: "light", label: "Claro", icon: Sun },
            { id: "dark", label: "Escuro", icon: Moon },
            { id: "system", label: "Sistema", icon: Monitor },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTheme(id === "system" ? "dark" : (id as "light" | "dark"))}
              className={`flex flex-col items-center gap-2 px-5 py-3.5 rounded-xl border transition-all ${
                (id === "system" && theme === "dark") || theme === id
                  ? "border-violet-500 bg-violet-500/10 text-violet-400"
                  : "border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-800 pt-5 space-y-4">
        <p className="text-slate-200 font-semibold">Preferências regionais</p>
        {[
          { label: "Moeda", value: currency, onChange: setCurrency, options: [{ v: "BRL", l: "R$ — Real Brasileiro" }, { v: "USD", l: "$ — Dólar Americano" }, { v: "EUR", l: "€ — Euro" }] },
          { label: "Formato de data", value: dateFormat, onChange: setDateFormat, options: [{ v: "dd/mm/yyyy", l: "DD/MM/AAAA (brasileiro)" }, { v: "mm/dd/yyyy", l: "MM/DD/AAAA" }, { v: "yyyy-mm-dd", l: "AAAA-MM-DD (ISO)" }] },
          { label: "Idioma", value: language, onChange: setLanguage, options: [{ v: "pt-BR", l: "Português (Brasil)" }, { v: "en-US", l: "English (US)" }, { v: "es", l: "Español" }] },
        ].map((f) => (
          <div key={f.label} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <Globe className="w-4 h-4 text-slate-500" /> {f.label}
            </div>
            <select
              value={f.value}
              onChange={(e) => f.onChange(e.target.value)}
              className="bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-3 py-2 outline-none focus:border-violet-500"
            >
              {f.options.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

function DataTab() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-slate-200 font-semibold mb-1">Exportar dados</h3>
        <p className="text-slate-500 text-sm mb-4">Baixe todos os seus dados financeiros em diferentes formatos.</p>
        <div className="flex flex-wrap gap-3">
          {[
            { label: "Exportar JSON", icon: Download, color: "text-blue-400" },
            { label: "Exportar CSV", icon: Download, color: "text-emerald-400" },
            { label: "Exportar PDF", icon: Download, color: "text-red-400" },
          ].map(({ label, icon: Icon, color }) => (
            <button
              key={label}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm px-4 py-2.5 rounded-xl transition-colors"
            >
              <Icon className={`w-4 h-4 ${color}`} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-800 pt-5">
        <h3 className="text-slate-200 font-semibold mb-1">Importar dados</h3>
        <p className="text-slate-500 text-sm mb-4">Importe transações de outros aplicativos.</p>
        <div className="border-2 border-dashed border-slate-700 hover:border-violet-500/50 rounded-xl p-6 text-center transition-colors cursor-pointer group">
          <Upload className="w-8 h-8 text-slate-600 group-hover:text-violet-400 mx-auto mb-2 transition-colors" />
          <p className="text-slate-400 text-sm">Arraste arquivos OFX, CSV ou clique para selecionar</p>
          <p className="text-slate-600 text-xs mt-1">Compatível com Nubank, Inter, Bradesco, Itaú e mais</p>
        </div>
      </div>

      <div className="border-t border-slate-800 pt-5">
        <h3 className="text-slate-200 font-semibold mb-1 flex items-center gap-2">
          <Key className="w-4 h-4 text-amber-400" /> Open Finance
        </h3>
        <p className="text-slate-500 text-sm mb-3">Conecte suas contas automaticamente via Open Finance Brasil.</p>
        <button className="flex items-center gap-2 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 text-sm px-4 py-2.5 rounded-xl transition-colors">
          Conectar via Open Finance <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="border-t border-slate-800 pt-5 p-4 bg-red-500/5 border border-red-500/10 rounded-xl">
        <h3 className="text-red-400 font-semibold mb-1 flex items-center gap-2">
          <Trash2 className="w-4 h-4" /> Zona de perigo
        </h3>
        <p className="text-slate-500 text-sm mb-3">Ações irreversíveis que afetam permanentemente sua conta.</p>
        <button className="flex items-center gap-2 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 text-sm px-4 py-2.5 rounded-xl transition-colors">
          <Trash2 className="w-4 h-4" /> Excluir minha conta
        </button>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const CONTENT: Record<string, React.ReactNode> = {
    profile: <ProfileTab />,
    security: <SecurityTab />,
    notifications: <NotificationsTab />,
    appearance: <AppearanceTab />,
    data: <DataTab />,
  };

  return (
    <div className="max-w-screen-lg mx-auto animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-50">Configurações</h1>
        <p className="text-slate-400 text-sm mt-0.5">Gerencie suas preferências e segurança</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <nav className="md:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm transition-colors border-b border-slate-800/60 last:border-0 ${
                  activeTab === id
                    ? "text-violet-400 bg-violet-500/10"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
                {activeTab === id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
              </button>
            ))}
          </div>
        </nav>

        <div className="md:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          {CONTENT[activeTab]}
        </div>
      </div>
    </div>
  );
}
