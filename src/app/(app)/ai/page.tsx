"use client";

import { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  TrendingDown,
  AlertTriangle,
  Target,
  Lightbulb,
  BarChart3,
  Bot,
  User,
  RefreshCw,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "Olá, Gustavo! 👋 Sou seu assistente financeiro com IA. Analisei suas finanças de maio/2026 e tenho algumas observações importantes.\n\nSeu **patrimônio líquido cresceu 4,1%** este mês (R$ 127.450), o que é excelente! Porém, identifiquei que seus gastos com Lazer estão **40% acima da média** dos últimos 3 meses.\n\nComo posso te ajudar hoje?",
    timestamp: new Date(),
  },
];

const SUGGESTIONS = [
  "Como está minha taxa de poupança?",
  "Onde posso economizar mais?",
  "Análise dos meus investimentos",
  "Projeção de saldo para junho",
  "Quais contas vencem essa semana?",
];

const AI_RESPONSES: Record<string, string> = {
  poupança:
    "Sua taxa de poupança em maio foi de **34,8%** (R$ 5.050 de R$ 14.500). Isso está **acima da média recomendada** de 20-30%. Parabéns! 🎉\n\nNo acumulado de 2026, você poupou R$ 18.300, o que representa 29,2% da sua renda total.",
  economizar:
    "Identifiquei **3 oportunidades de economia**:\n\n1. **Assinaturas**: Você tem 6 assinaturas ativas (R$ 340/mês). Revise as que menos usa — potencial de economia: R$ 80-120/mês\n\n2. **Delivery de comida**: Gastos com iFood foram R$ 380 em maio (+52% vs abril). Cozinhar em casa 2x/semana pode economizar R$ 150/mês\n\n3. **Gasolina**: Com o aumento do combustível, considere combinar trajetos. Economia estimada: R$ 60/mês",
  investimentos:
    "Sua carteira de investimentos vale **R$ 110.200** com retorno acumulado de **+14,2%** (R$ 13.600).\n\n📈 **Destaques positivos:**\n- Bitcoin: +116% de retorno (R$ 4.800)\n- HGLG11: +8,7% com dividendos regulares\n\n⚠️ **Atenção:**\n- PETR4: -2,1% no mês (volatilidade do petróleo)\n- Concentração alta em renda variável (68%)\n\n💡 **Sugestão:** Aumentar a posição em Tesouro SELIC para sua reserva de emergência.",
  projeção:
    "Com base no seu histórico, aqui está a **projeção para junho/2026**:\n\n💰 **Receita prevista:** R$ 14.500 (salário + freelances)\n💸 **Despesas estimadas:** R$ 9.800\n📊 **Saldo projetado em 30/06:** R$ 17.890\n\nContas importantes que vencem em junho:\n- Fatura Nubank: R$ 4.320 (dia 15)\n- Fatura Itaú: R$ 8.750 (dia 20)\n- IPVA parcela 3/4: ~R$ 890",
  contas:
    "Aqui estão as **contas que vencem nos próximos 7 dias**:\n\n🔴 **Urgente (< 3 dias):**\n- Fatura Nubank Ultraviolet — R$ 4.320,50 (vence dia 15/06)\n\n🟡 **Esta semana:**\n- Spotify — R$ 21,90 (dia 17/06)\n- HBO Max — R$ 34,90 (dia 18/06)\n\n💡 Configure alertas automáticos em Configurações → Notificações para nunca perder uma data.",
};

function getAIResponse(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("poupança") || q.includes("taxa")) return AI_RESPONSES.poupança;
  if (q.includes("economizar") || q.includes("economia") || q.includes("reduzir") || q.includes("onde")) return AI_RESPONSES.economizar;
  if (q.includes("investimento") || q.includes("carteira") || q.includes("ações")) return AI_RESPONSES.investimentos;
  if (q.includes("projeção") || q.includes("junho") || q.includes("próximo") || q.includes("saldo")) return AI_RESPONSES.projeção;
  if (q.includes("conta") || q.includes("vence") || q.includes("semana") || q.includes("fatura")) return AI_RESPONSES.contas;
  return "Entendi sua pergunta! Baseado na análise das suas finanças de maio/2026, posso dizer que sua situação financeira está **estável e em crescimento**.\n\nPosso te ajudar com análises específicas sobre receitas, despesas, investimentos, metas ou projeções futuras. O que gostaria de saber?";
}

function InsightCard({
  icon: Icon,
  title,
  description,
  type,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  type: "warning" | "success" | "info" | "danger";
}) {
  const colors = {
    warning: { bg: "bg-amber-500/10 border-amber-500/20", icon: "text-amber-400", badge: "bg-amber-500/20 text-amber-400" },
    success: { bg: "bg-emerald-500/10 border-emerald-500/20", icon: "text-emerald-400", badge: "bg-emerald-500/20 text-emerald-400" },
    info: { bg: "bg-blue-500/10 border-blue-500/20", icon: "text-blue-400", badge: "bg-blue-500/20 text-blue-400" },
    danger: { bg: "bg-red-500/10 border-red-500/20", icon: "text-red-400", badge: "bg-red-500/20 text-red-400" },
  };
  const c = colors[type];

  return (
    <div className={`p-3.5 rounded-xl border ${c.bg} flex gap-3`}>
      <div className={`mt-0.5 shrink-0 ${c.icon}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <p className="text-slate-200 text-sm font-semibold">{title}</p>
        <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";

  const formatContent = (text: string) => {
    return text.split("\n").map((line, i) => {
      const formatted = line
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/📈|📊|💰|💸|🔴|🟡|💡|⚠️|🎉/g, (emoji) => `<span>${emoji}</span>`);
      return (
        <span key={i} className="block" dangerouslySetInnerHTML={{ __html: formatted || "&nbsp;" }} />
      );
    });
  };

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isUser ? "bg-violet-600" : "bg-slate-700"}`}>
        {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-violet-400" />}
      </div>
      <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${isUser ? "bg-violet-600 rounded-tr-sm" : "bg-slate-800 border border-slate-700/60 rounded-tl-sm"}`}>
        <div className={`text-sm leading-relaxed space-y-1 ${isUser ? "text-white" : "text-slate-200"}`}>
          {formatContent(message.content)}
        </div>
        <p className={`text-xs mt-1.5 ${isUser ? "text-violet-300" : "text-slate-500"}`}>
          {message.timestamp.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
    </div>
  );
}

export default function AIPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));
    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: getAIResponse(text),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="max-w-screen-xl mx-auto animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-violet-400" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Assistente IA</h1>
          <p className="text-slate-400 text-sm">Análise inteligente das suas finanças</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Insights panel */}
        <div className="space-y-4">
          <h2 className="text-slate-300 font-semibold text-sm uppercase tracking-wide flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-400" /> Insights do mês
          </h2>
          <div className="space-y-3">
            <InsightCard
              icon={AlertTriangle}
              type="warning"
              title="Gasto incomum detectado"
              description="Lazer +40% acima da média. Você gastou R$ 890 vs R$ 635 nos últimos 3 meses."
            />
            <InsightCard
              icon={BarChart3}
              type="info"
              title="Previsão de saldo"
              description="Estimativa para 30/06: R$ 17.890 com base no seu padrão histórico."
            />
            <InsightCard
              icon={Lightbulb}
              type="success"
              title="Oportunidade de economia"
              description="Reduza assinaturas inativas e economize até R$ 120/mês automaticamente."
            />
            <InsightCard
              icon={Target}
              type="danger"
              title="Meta em risco"
              description="Viagem Europa precisa de R$ 450/mês. Você aportou R$ 300 em maio."
            />
            <InsightCard
              icon={TrendingDown}
              type="success"
              title="Taxa de poupança"
              description="34,8% da renda poupada em maio — acima da meta de 30%. Excelente!"
            />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mb-3">Perguntas frequentes</p>
            <div className="space-y-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="w-full text-left text-xs text-slate-300 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/40 hover:border-slate-600/60 rounded-lg px-3 py-2 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat panel */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col" style={{ height: "70vh", minHeight: 480 }}>
          <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-slate-100 font-semibold text-sm">FinBot IA</p>
              <p className="text-emerald-400 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                Online
              </p>
            </div>
            <button
              onClick={() => setMessages(INITIAL_MESSAGES)}
              className="ml-auto text-slate-500 hover:text-slate-300 transition-colors"
              title="Nova conversa"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-violet-400" />
                </div>
                <div className="bg-slate-800 border border-slate-700/60 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1.5 items-center h-4">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 border-t border-slate-800">
            <div className="flex gap-2 flex-wrap mb-3">
              {SUGGESTIONS.slice(0, 3).map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs text-violet-400 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/20 rounded-full px-3 py-1 transition-colors whitespace-nowrap"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pergunte algo sobre suas finanças..."
                className="flex-1 bg-slate-800 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-violet-500 placeholder:text-slate-500 transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 flex items-center justify-center bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-xl transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
