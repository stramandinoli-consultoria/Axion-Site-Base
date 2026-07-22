import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  FileSpreadsheet, Database, Network, BarChart3, TrendingDown,
  RotateCw, ShoppingCart, Eye, Users, AlertTriangle, DollarSign,
  Building2, ConstructionIcon, UserRound, Package, Wallet, Handshake,
  Truck, ShieldCheck, HardHat, Wrench, Calendar, Ruler, Factory,
  Coins, LineChart, Rocket, Gauge, Zap, Target, Link2, Sparkles,
  Compass, Cog, PlayCircle, Activity, Repeat, Award,
  Heart, ScrollText, HandHeart, Trophy, Leaf, Menu, X,
  Mail, Phone, MessageCircle, ArrowRight, MapPin, Instagram,
} from "lucide-react";
import axionLogo from "@/assets/axion-logo.png";
import axionMark from "@/assets/axion-mark.png";
import heroBg from "@/assets/hero-industrial.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:image", content: heroBg },
      { name: "twitter:image", content: heroBg },
    ],
  }),
  component: Index,
});

const nav = [
  { id: "problema", label: "O Problema", num: "02" },
  { id: "impacto", label: "O Impacto", num: "03" },
  { id: "proposta", label: "Proposta", num: "04" },
  { id: "etapa1", label: "Etapa 1", num: "05" },
  { id: "etapa2", label: "Etapa 2", num: "06" },
  { id: "beneficios", label: "Benefícios", num: "07" },
  { id: "metodologia", label: "Metodologia", num: "08" },
  { id: "valores", label: "Valores", num: "09" },
  { id: "contato", label: "Contato", num: "11" },
];

function SectionLabel({ num, title }: { num: string; title: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="section-index">{num}</span>
      <span className="h-px flex-1 max-w-16 bg-gradient-to-r from-steel to-transparent" />
      <span className="section-index text-ember">{title}</span>
    </div>
  );
}

function IconCircle({ children, tone = "steel" }: { children: React.ReactNode; tone?: "steel" | "ember" }) {
  const color = tone === "ember" ? "text-ember border-ember/50" : "text-steel border-steel/50";
  return (
    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-full border ${color} bg-background/40`}>
      {children}
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`glass-card rounded-xl p-6 transition-all hover:-translate-y-1 hover:border-ember/40 ${className}`}>{children}</div>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <a href="#top" className="flex items-center gap-2">
          <img src={axionMark} alt="Axion" className="h-10 w-auto" />
          <span className="hidden sm:inline font-display text-lg font-bold tracking-widest text-foreground">AXION</span>
        </a>
        <nav className="hidden lg:flex items-center gap-6">
          {nav.slice(0, -1).map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-sm text-muted-foreground transition-colors hover:text-ember">
              {n.label}
            </a>
          ))}
          <a href="#contato" className="btn-ember btn-ember-hover rounded-md px-4 py-2 text-xs">
            Fale com um especialista
          </a>
        </nav>
        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl">
          <nav className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-3">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className="text-sm text-muted-foreground hover:text-ember">
                <span className="text-ember mr-2">{n.num}</span>{n.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img src={heroBg} alt="" width={1920} height={1080} className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="absolute inset-0 diagonal-lines opacity-70" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 w-full">
        <div className="reveal max-w-4xl">
          <img src={axionLogo} alt="Axion Engenharia Estratégica" className="mb-10 h-20 md:h-28 w-auto" />
          <div className="mb-4 flex items-center gap-3">
            <span className="section-index">01</span>
            <span className="h-px w-16 bg-gradient-to-r from-steel to-transparent" />
            <span className="section-index text-ember">Hero</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase leading-[1.05] tracking-tight text-foreground">
            Transformando crescimento em{" "}
            <span className="text-ember">controle operacional.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Estruturação de processos, integração de setores e gestão orientada por dados para empresas de engenharia e montagem industrial.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contato" className="btn-ember btn-ember-hover inline-flex items-center gap-2 rounded-md px-7 py-4 text-sm">
              Solicitar diagnóstico <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#proposta" className="inline-flex items-center gap-2 rounded-md border border-steel/50 bg-background/40 px-7 py-4 text-sm font-semibold uppercase tracking-widest text-steel hover:border-steel">
              Conhecer a proposta
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const problems = [
  { icon: FileSpreadsheet, text: "Informações espalhadas entre", em: "planilhas, WhatsApp e pessoas." },
  { icon: Database, text: "Dificuldade para", em: "consolidar dados rapidamente." },
  { icon: Network, text: "Compras, RH, financeiro e operação trabalhando de", em: "forma isolada." },
  { icon: BarChart3, text: "Decisões importantes tomadas sem", em: "indicadores confiáveis." },
  { icon: TrendingDown, text: "Perda de", em: "margem sem que a causa fique evidente." },
];

const sectors = ["Compras", "Financeiro", "Almoxarifado", "Obras", "Comercial", "Frota", "Planejamento", "RH"];

function Problema() {
  return (
    <section id="problema" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="02" title="O Problema" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          A empresa cresce. <span className="text-steel">Os processos</span> nem sempre acompanham.
        </h2>
        <div className="mt-16 grid gap-12 lg:grid-cols-2 items-center">
          <ul className="space-y-6">
            {problems.map((p, i) => (
              <li key={i} className="flex gap-4 items-start">
                <IconCircle><p.icon className="h-5 w-5" /></IconCircle>
                <p className="pt-2 text-base md:text-lg text-muted-foreground">
                  {p.text} <span className="text-ember font-semibold">{p.em}</span>
                </p>
              </li>
            ))}
          </ul>
          <div className="relative aspect-square max-w-md mx-auto w-full">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <defs>
                <radialGradient id="ctr" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="oklch(0.72 0.18 55)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="oklch(0.72 0.18 55)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="200" r="180" fill="none" stroke="oklch(0.55 0.12 245 / 0.3)" strokeDasharray="4 6" />
              <circle cx="200" cy="200" r="60" fill="url(#ctr)" />
              {sectors.map((s, i) => {
                const angle = (i / sectors.length) * Math.PI * 2 - Math.PI / 2;
                const x = 200 + Math.cos(angle) * 160;
                const y = 200 + Math.sin(angle) * 160;
                const cx = 200 + (Math.random() - 0.5) * 80;
                const cy = 200 + (Math.random() - 0.5) * 80;
                return (
                  <g key={s}>
                    <path
                      d={`M ${x} ${y} Q ${cx} ${cy} 200 200`}
                      fill="none"
                      stroke={i % 2 === 0 ? "oklch(0.55 0.12 245 / 0.5)" : "oklch(0.72 0.18 55 / 0.4)"}
                      strokeWidth="1.2"
                    />
                    <circle cx={x} cy={y} r="6" fill="oklch(0.20 0.025 250)" stroke="oklch(0.72 0.11 245)" strokeWidth="1.5" />
                    <text
                      x={x}
                      y={y + (Math.sin(angle) > 0 ? 22 : -14)}
                      textAnchor="middle"
                      className="fill-foreground"
                      style={{ fontSize: 12, fontFamily: "Oswald, sans-serif", letterSpacing: "0.1em" }}
                    >
                      {s.toUpperCase()}
                    </text>
                  </g>
                );
              })}
              <circle cx="200" cy="200" r="10" fill="oklch(0.72 0.18 55)" />
            </svg>
          </div>
        </div>
        <div className="mt-16 glass-card rounded-2xl border-l-4 border-l-ember p-8 md:p-10">
          <p className="font-display text-xl md:text-2xl uppercase leading-relaxed">
            Processos desconectados geram informações fragmentadas, e isso impacta diretamente a <span className="text-ember">gestão e os resultados.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

const impacts = [
  { icon: RotateCw, title: "Retrabalho", desc: "Falhas de comunicação e processos mal definidos geram retrabalho e atraso." },
  { icon: ShoppingCart, title: "Compras Emergenciais", desc: "Falta de planejamento e controle resultam em compras de última hora e mais caras." },
  { icon: Eye, title: "Baixa Previsibilidade", desc: "Dificuldade para prever custos, prazos e necessidades futuras da operação." },
  { icon: Users, title: "Perda de Produtividade", desc: "Equipes e recursos mal alocados e processos ineficientes reduzem a produtividade." },
  { icon: AlertTriangle, title: "Dificuldade para Identificar Desvios", desc: "Sem dados confiáveis, os desvios só aparecem quando o impacto já aconteceu." },
  { icon: DollarSign, title: "Menor Rentabilidade", desc: "Custos fora de controle e baixa eficiência operacional reduzem diretamente a margem de lucro." },
];

function Impacto() {
  return (
    <section id="impacto" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="absolute inset-0 diagonal-lines opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionLabel num="03" title="O Impacto" />
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
            O resultado aparece na <span className="text-ember">operação e no caixa.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Quando os processos não estão integrados e as informações não fluem, as consequências são inevitáveis.
          </p>
        </div>
        <blockquote className="my-14 border-l-4 border-l-ember pl-6 md:pl-8 py-2">
          <p className="text-xl md:text-2xl font-display uppercase leading-relaxed text-foreground">
            A maioria das perdas não acontece por falta de competência da equipe, mas pela <span className="text-ember">falta de integração entre processos e informações.</span>
          </p>
        </blockquote>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {impacts.map((it) => (
            <Card key={it.title}>
              <IconCircle tone="ember"><it.icon className="h-5 w-5" /></IconCircle>
              <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-wide">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </Card>
          ))}
        </div>
        <p className="mt-16 text-center font-display text-base md:text-lg uppercase tracking-wider text-steel max-w-4xl mx-auto leading-relaxed">
          A falta de integração entre processos e informações não é apenas um problema operacional. <br className="hidden md:block" />
          É um fator que <span className="text-ember">compromete resultados, limita o crescimento e reduz a competitividade.</span>
        </p>
      </div>
    </section>
  );
}

function Proposta() {
  return (
    <section id="proposta" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="04" title="A Proposta Axion" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          Uma implementação em <span className="text-ember">duas etapas.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Um caminho estruturado para organizar sua gestão e integrar toda a operação. O objetivo é criar uma empresa integrada, eficiente e preparada para crescer com controle.
        </p>
        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_auto_1fr] items-stretch">
          <div className="glass-card rounded-2xl p-8 md:p-10 border-t-2 border-t-ember">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-ember to-ember-bright/60 flex items-center justify-center">
                <Building2 className="h-8 w-8 text-background" />
              </div>
              <div>
                <p className="section-index">Etapa 01</p>
                <h3 className="font-display text-2xl font-bold uppercase text-ember">Estruturação Interna</h3>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Organizar e conectar os setores internos, padronizando processos e consolidando informações em uma única fonte de verdade.
            </p>
          </div>
          <div className="hidden lg:flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="h-16 w-px bg-gradient-to-b from-ember to-steel" />
              <ArrowRight className="h-6 w-6 text-steel" />
              <div className="h-16 w-px bg-gradient-to-b from-steel to-ember" />
            </div>
          </div>
          <div className="glass-card rounded-2xl p-8 md:p-10 border-t-2 border-t-steel">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-steel to-steel-light/60 flex items-center justify-center">
                <ConstructionIcon className="h-8 w-8 text-background" />
              </div>
              <div>
                <p className="section-index">Etapa 02</p>
                <h3 className="font-display text-2xl font-bold uppercase text-steel">Integração das Obras</h3>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Integrar a operação das obras à gestão, conectando o campo à tomada de decisão em tempo real.
            </p>
          </div>
        </div>
        <p className="mt-16 text-center font-display text-lg md:text-xl uppercase tracking-wider">
          Duas etapas, um mesmo propósito: <span className="text-ember">transformar informação em decisões que geram resultados.</span>
        </p>
      </div>
    </section>
  );
}

const etapa1 = [
  { icon: UserRound, title: "RH", desc: "Gestão de pessoas, contratações, treinamentos e performance." },
  { icon: ShoppingCart, title: "Compras", desc: "Processos de compras planejadas, negociação e controle de fornecedores." },
  { icon: Package, title: "Almoxarifado", desc: "Controle de estoques, materiais, entradas e saídas." },
  { icon: Wallet, title: "Financeiro", desc: "Contas a pagar e receber, fluxo de caixa, conciliações e relatórios." },
  { icon: Handshake, title: "Comercial", desc: "Propostas, contratos, clientes e oportunidades comerciais." },
  { icon: Truck, title: "Frota", desc: "Controle de veículos, manutenções, abastecimentos e documentações." },
  { icon: ShieldCheck, title: "Segurança", desc: "Gestão de documentos, inspeções, treinamentos e indicadores." },
];

function Etapa1() {
  return (
    <section id="etapa1" className="relative py-24 md:py-32 border-t border-border/40 bg-background/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="05" title="Etapa 1 — Estruturação Interna" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          Organização dos <span className="text-ember">setores internos.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A primeira etapa consiste em organizar e integrar os setores administrativos e de suporte.
        </p>
        <div className="mt-10 inline-flex items-center gap-3 rounded-lg border border-ember/40 bg-ember/5 px-5 py-3">
          <Target className="h-5 w-5 text-ember" />
          <p className="font-display uppercase tracking-wide"><span className="text-muted-foreground">Objetivo:</span> Criar uma única fonte de informação para a empresa.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {etapa1.map((s) => (
            <Card key={s.title}>
              <IconCircle tone="ember"><s.icon className="h-5 w-5" /></IconCircle>
              <h3 className="mt-5 font-display text-xl font-bold uppercase">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </Card>
          ))}
        </div>
        <p className="mt-14 font-display text-center text-base md:text-lg uppercase tracking-wider text-steel">
          Integração, padronização e fluxo de informações. <br />
          <span className="text-ember">Setor conectado, empresa fortalecida.</span>
        </p>
      </div>
    </section>
  );
}

const etapa2 = [
  { icon: HardHat, title: "Equipes", desc: "Alocação, controle de ponto, produtividade e desempenho." },
  { icon: Wrench, title: "Equipamentos", desc: "Disponibilidade, utilização, manutenção e custos operacionais." },
  { icon: Truck, title: "Frota", desc: "Rastreamento, consumo, manutenção e controle de despesas." },
  { icon: Calendar, title: "Cronogramas", desc: "Planejamento, avanço físico, marcos e visibilidade do andamento." },
  { icon: Ruler, title: "Medições", desc: "Apontamentos, medições, recebimentos e controle de contratos." },
  { icon: Factory, title: "Produção", desc: "Acompanhamento diário da produção e metas x realizado." },
  { icon: Coins, title: "Custos", desc: "Custos reais, orçados, comprometidos e análises de desvios." },
  { icon: LineChart, title: "Indicadores", desc: "Dashboards e relatórios para uma gestão orientada por dados." },
];

function Etapa2() {
  return (
    <section id="etapa2" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="06" title="Etapa 2 — Integração das Obras" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          Integração da operação <span className="text-steel">das obras.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A segunda etapa conecta o campo à gestão, integrando informações operacionais para acompanhar, analisar e decidir com precisão.
        </p>
        <div className="mt-10 inline-flex items-center gap-3 rounded-lg border border-steel/40 bg-steel/5 px-5 py-3">
          <Target className="h-5 w-5 text-steel" />
          <p className="font-display uppercase tracking-wide"><span className="text-muted-foreground">Objetivo:</span> Conectar a realidade do campo à tomada de decisão.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {etapa2.map((s) => (
            <Card key={s.title}>
              <IconCircle><s.icon className="h-5 w-5" /></IconCircle>
              <h3 className="mt-5 font-display text-xl font-bold uppercase">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </Card>
          ))}
        </div>
        <p className="mt-14 font-display text-center text-base md:text-lg uppercase tracking-wider text-steel">
          Dados do campo integrados, confiáveis e atualizados. <br />
          <span className="text-ember">Visibilidade completa para tomadas de decisão mais rápidas e assertivas.</span>
        </p>
      </div>
    </section>
  );
}

const beneficios = [
  { icon: Rocket, title: "Mais Produtividade", desc: "Processos integrados reduzem retrabalho e aumentam a eficiência da equipe." },
  { icon: Gauge, title: "Mais Controle", desc: "Informações centralizadas garantem visibilidade e segurança em todas as frentes." },
  { icon: TrendingDown, title: "Menos Custos", desc: "Melhor gestão de recursos e decisões assertivas reduzem perdas e desperdícios." },
  { icon: Zap, title: "Decisões Mais Rápidas", desc: "Dados confiáveis e atualizados permitem agir com agilidade e precisão." },
  { icon: Link2, title: "Alinhamento Total", desc: "Todas as áreas conectadas trabalham com o mesmo objetivo e na mesma direção." },
  { icon: Sparkles, title: "Resultados Sustentáveis", desc: "Uma gestão estruturada gera crescimento sólido e performance consistente no longo prazo." },
];

function Beneficios() {
  return (
    <section id="beneficios" className="relative py-24 md:py-32 border-t border-border/40 bg-background/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="07" title="Benefícios da Implementação" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          Muito mais que <span className="text-ember">organização.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          A integração entre processos e informações gera <span className="text-ember font-semibold">ganhos reais</span> em eficiência, controle e resultados. Implementar é investir em <span className="text-ember font-semibold">inteligência operacional</span> e vantagem competitiva.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {beneficios.map((b) => (
            <Card key={b.title}>
              <IconCircle tone="ember"><b.icon className="h-5 w-5" /></IconCircle>
              <h3 className="mt-5 font-display text-lg font-bold uppercase">{b.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{b.desc}</p>
            </Card>
          ))}
        </div>
        <div className="mt-16 glass-card rounded-2xl border-l-4 border-l-ember p-8 md:p-10">
          <p className="font-display text-xl md:text-2xl uppercase leading-relaxed">
            Organizar hoje é preparar a empresa para <span className="text-ember">escalar com segurança, eficiência e lucratividade.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

const metodologia = [
  { n: "01", icon: Compass, title: "Planejamento", desc: "Entendemos o escopo, mapeamos riscos e definimos o plano de ação ideal para o projeto." },
  { n: "02", icon: Link2, title: "Integração", desc: "Integramos processos, informações e equipes para assegurar alinhamento total." },
  { n: "03", icon: PlayCircle, title: "Execução", desc: "Executamos com disciplina, acompanhamento constante e foco em resultado." },
  { n: "04", icon: Activity, title: "Monitoramento", desc: "Acompanhamos indicadores em tempo real para garantir performance e conformidade." },
  { n: "05", icon: Repeat, title: "Análise e Melhoria", desc: "Analisamos dados, identificamos oportunidades e promovemos melhorias contínuas." },
  { n: "06", icon: Award, title: "Entrega e Valor", desc: "Entregamos com qualidade e segurança, gerando valor sustentável para o cliente." },
];

function Metodologia() {
  return (
    <section id="metodologia" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="08" title="Metodologia Axion" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          Nossa metodologia, <span className="text-ember">seu resultado.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          A Axion aplica uma metodologia própria de gestão, baseada em processos integrados, tecnologia e pessoas, garantindo previsibilidade e excelência em cada etapa.
        </p>
        <div className="mt-10 inline-flex items-center gap-3 rounded-lg border border-ember/40 bg-ember/5 px-5 py-3">
          <Cog className="h-5 w-5 text-ember" />
          <p className="font-display uppercase tracking-wide"><span className="text-muted-foreground">Foco:</span> Entregar com qualidade, segurança e eficiência, sempre.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {metodologia.map((m) => (
            <div key={m.n} className="glass-card rounded-xl p-8 relative overflow-hidden group hover:border-ember/40 transition-all">
              <span className="absolute -top-4 -right-2 font-display text-7xl font-bold text-ember/10 group-hover:text-ember/20 transition-colors">{m.n}</span>
              <IconCircle tone="ember"><m.icon className="h-5 w-5" /></IconCircle>
              <h3 className="mt-5 font-display text-xl font-bold uppercase">{m.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{m.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-14 font-display text-center text-base md:text-lg uppercase tracking-wider text-steel">
          Processos bem definidos. Informações conectadas. Pessoas alinhadas. <br />
          <span className="text-ember">Essa é a metodologia Axion.</span>
        </p>
      </div>
    </section>
  );
}

const valores = [
  { icon: ShieldCheck, title: "Segurança", desc: "Cuidamos de pessoas, processos e informações com responsabilidade." },
  { icon: Award, title: "Qualidade", desc: "Buscamos excelência em cada detalhe, sempre." },
  { icon: ScrollText, title: "Integridade", desc: "Agimos com ética, transparência e respeito em tudo que fazemos." },
  { icon: HandHeart, title: "Colaboração", desc: "Acreditamos no trabalho em equipe e no poder das conexões." },
  { icon: Sparkles, title: "Inovação", desc: "Incentivamos ideias e soluções que geram valor e evolução." },
  { icon: Trophy, title: "Foco em Resultados", desc: "Somos determinados a entregar resultados que superam expectativas." },
];

function Valores() {
  return (
    <section id="valores" className="relative py-24 md:py-32 border-t border-border/40 bg-background/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="09" title="Nossos Valores" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          Valores que <span className="text-ember">nos sustentam.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Nossos valores são o alicerce de cada decisão, ação e relacionamento. Eles nos guiam para entregar sempre o melhor resultado.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {valores.map((v) => (
            <Card key={v.title}>
              <IconCircle tone="ember"><v.icon className="h-5 w-5" /></IconCircle>
              <h3 className="mt-5 font-display text-xl font-bold uppercase">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

const proposito = [
  { icon: Heart, title: "Centrados nas Pessoas", desc: "Valorizamos pessoas e relações. Acreditamos que elas são o nosso maior ativo." },
  { icon: ScrollText, title: "Ética e Transparência", desc: "Atuamos com integridade, clareza e respeito em todas as nossas relações." },
  { icon: Target, title: "Foco no Cliente", desc: "Entendemos necessidades, antecipamos soluções e superamos expectativas." },
  { icon: Award, title: "Excelência Operacional", desc: "Buscamos eficiência, qualidade e melhoria contínua em tudo que fazemos." },
  { icon: HandHeart, title: "Parceria e Colaboração", desc: "Trabalhamos juntos, dentro e fora da empresa, para alcançar grandes resultados." },
  { icon: Leaf, title: "Sustentabilidade", desc: "Promovemos decisões responsáveis que geram valor para o presente e o futuro." },
];

function Proposito() {
  return (
    <section id="proposito" className="relative py-24 md:py-32 border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel num="10" title="Propósito e Compromisso" />
        <h2 className="max-w-4xl font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
          Nosso propósito, <span className="text-ember">nosso compromisso.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Nosso propósito é transformar informação em resultados, impulsionando empresas com gestão integrada, tecnologia e pessoas comprometidas com a excelência.
        </p>
        <div className="mt-10 inline-flex items-center gap-3 rounded-lg border border-ember/40 bg-ember/5 px-5 py-3">
          <Handshake className="h-5 w-5 text-ember" />
          <p className="font-display uppercase tracking-wide"><span className="text-muted-foreground">Nosso Compromisso:</span> Entregar soluções que geram valor real e sustentável.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {proposito.map((p) => (
            <Card key={p.title}>
              <IconCircle tone="ember"><p.icon className="h-5 w-5" /></IconCircle>
              <h3 className="mt-5 font-display text-xl font-bold uppercase">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
            </Card>
          ))}
        </div>
        <p className="mt-14 font-display text-center text-base md:text-lg uppercase tracking-wider text-steel">
          Propósito que inspira. Compromisso que transforma. <br />
          <span className="text-ember">Juntos, construímos resultados extraordinários.</span>
        </p>
      </div>
    </section>
  );
}

function Contato() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contato" className="relative py-24 md:py-32 border-t border-border/40 overflow-hidden">
      <div className="absolute inset-0 diagonal-lines opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionLabel num="11" title="Contato" />
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
              Vamos transformar <span className="text-ember">sua operação?</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Solicite um diagnóstico gratuito e descubra como estruturar sua gestão para escalar com segurança e lucratividade.
            </p>
            <div className="mt-10 space-y-4">
              <a href="https://wa.me/5515988321228" target="_blank" rel="noreferrer" className="flex items-center gap-4 glass-card rounded-xl p-5 hover:border-ember/50 transition-all">
                <IconCircle tone="ember"><MessageCircle className="h-5 w-5" /></IconCircle>
                <div>
                  <p className="section-index text-ember">WhatsApp</p>
                  <p className="font-display font-bold">(15) 98832-1228</p>
                </div>
              </a>
              <a href="mailto:axion_Engenharia@hotmail.com" className="flex items-center gap-4 glass-card rounded-xl p-5 hover:border-ember/50 transition-all">
                <IconCircle><Mail className="h-5 w-5" /></IconCircle>
                <div>
                  <p className="section-index text-steel">E-mail</p>
                  <p className="font-display font-bold">axion_Engenharia@hotmail.com</p>
                </div>
              </a>
              <a href="https://instagram.com/axion.construtoras" target="_blank" rel="noreferrer" className="flex items-center gap-4 glass-card rounded-xl p-5 hover:border-ember/50 transition-all">
                <IconCircle><Instagram className="h-5 w-5" /></IconCircle>
                <div>
                  <p className="section-index text-steel">Instagram</p>
                  <p className="font-display font-bold">@axion.construtoras</p>
                </div>
              </a>
              <div className="flex items-center gap-4 glass-card rounded-xl p-5">
                <IconCircle><MapPin className="h-5 w-5" /></IconCircle>
                <div>
                  <p className="section-index text-steel">Atendimento</p>
                  <p className="font-display font-bold">Todo o Brasil</p>
                </div>
              </div>
            </div>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="glass-card rounded-2xl p-8 md:p-10 space-y-5"
          >
            {sent ? (
              <div className="text-center py-10">
                <div className="mx-auto h-16 w-16 rounded-full bg-ember/20 flex items-center justify-center mb-6">
                  <Sparkles className="h-8 w-8 text-ember" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase">Mensagem enviada!</h3>
                <p className="mt-3 text-muted-foreground">Nossa equipe entrará em contato em breve.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="Nome" name="nome" required />
                  <Field label="Empresa" name="empresa" required />
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                  <Field label="E-mail" name="email" type="email" required />
                  <Field label="Telefone" name="telefone" type="tel" required />
                </div>
                <div>
                  <label className="section-index block mb-2">Mensagem</label>
                  <textarea
                    name="mensagem"
                    rows={4}
                    required
                    maxLength={1000}
                    className="w-full rounded-md border border-border bg-background/60 px-4 py-3 text-foreground focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30 transition"
                  />
                </div>
                <button type="submit" className="btn-ember btn-ember-hover w-full rounded-md px-6 py-4 text-sm inline-flex items-center justify-center gap-2">
                  Solicitar diagnóstico <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="section-index block mb-2">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        maxLength={255}
        className="w-full rounded-md border border-border bg-background/60 px-4 py-3 text-foreground focus:border-ember focus:outline-none focus:ring-2 focus:ring-ember/30 transition"
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={axionMark} alt="Axion" className="h-10 w-auto" />
          <div>
            <p className="font-display font-bold tracking-widest">AXION</p>
            <p className="text-xs text-muted-foreground tracking-widest">ENGENHARIA ESTRATÉGICA</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
          {nav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-sm text-muted-foreground hover:text-ember transition-colors">{n.label}</a>
          ))}
        </nav>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Axion Engenharia Estratégica
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Problema />
      <Impacto />
      <Proposta />
      <Etapa1 />
      <Etapa2 />
      <Beneficios />
      <Metodologia />
      <Valores />
      <Proposito />
      <Contato />
      <Footer />
      <a
        href="https://wa.me/5515988321228"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-gradient-to-br from-ember to-ember-bright shadow-glow-ember flex items-center justify-center text-background hover:scale-110 transition-transform"
        style={{ boxShadow: "0 12px 30px -8px oklch(0.72 0.18 55 / 0.6)" }}
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </main>
  );
}
