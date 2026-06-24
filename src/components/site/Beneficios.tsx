import { CreditCard, TrendingUp, ShieldCheck, Users } from "lucide-react";

const items = [
  {
    icon: Users,
    title: "Consultoria Dedicada",
    text: "Nossa equipe conhece seu mercado e entende as necessidades específicas do seu segmento.",
  },
  {
    icon: ShieldCheck,
    title: "Relação de Confiança",
    text: "Construímos parcerias duradouras com transparência e suporte em cada etapa do processo.",
  },
  {
    icon: CreditCard,
    title: "Soluções Sob Medida",
    text: "Cada proposta é desenhada para o momento real do seu negócio, não para um perfil genérico.",
  },
  {
    icon: TrendingUp,
    title: "Agilidade Real",
    text: "D+2 na sua conta. Processo desburocratizado para não perder oportunidades de venda.",
  },
];

export function Beneficios() {
  return (
    <section id="sobre" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Por que escolher a Humacred
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            Diferente dos grandes bancos, aqui você não é um número.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Cada lojista é único — e nosso atendimento reflete isso. Focamos em crescimento sustentável do seu negócio com crédito ágil, flexível e transparente.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 hover:shadow-sm transition"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/5 text-primary group-hover:bg-accent/10 group-hover:text-accent transition">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-primary">
                {title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
