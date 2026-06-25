import { TrendingUp, Globe, Shield } from "lucide-react";

const resultados = [
  {
    icon: TrendingUp,
    title: "30%+",
    subtitle: "Aumento Médio",
    text: "Aumento médio na geração de caixa e taxa de aprovação para parceiros.",
  },
  {
    icon: Globe,
    title: "Parcerias",
    subtitle: "Globais",
    text: "Colaboração estratégica com fundos nacionais e internacionais.",
  },
  {
    icon: Shield,
    title: "Sólida",
    subtitle: "Sustentação",
    text: "Sustentação financeira robusta para crescimento contínuo e escalável.",
  },
];

export function ResultadosComprovados() {
  return (
    <section className="bg-primary text-primary-foreground py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Comprovado
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
            Resultados Comprovados e Solidez
          </h2>
          <p className="mt-5 text-lg text-white/80 leading-relaxed">
            Impulsionando o crescimento com segurança e credibilidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resultados.map(({ icon: Icon, title, subtitle, text }) => (
            <div
              key={title}
              className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 hover:border-accent/40 transition"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-4xl sm:text-5xl font-bold">{title}</h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-accent">
                {subtitle}
              </p>
              <p className="mt-5 text-base text-white/75 leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
