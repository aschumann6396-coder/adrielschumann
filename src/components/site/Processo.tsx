const steps = [
  {
    n: "01",
    title: "Solicite sua Análise",
    text: "Entre em contato e nossa equipe fará uma avaliação personalizada do seu negócio.",
  },
  {
    n: "02",
    title: "Receba a Proposta",
    text: "Condições claras, flexíveis e adaptadas à realidade do seu faturamento.",
  },
  {
    n: "03",
    title: "Dinheiro em D+2",
    text: "Com aprovação ágil, o crédito chega rápido para impulsionar suas vendas.",
  },
  {
    n: "04",
    title: "Crescimento Contínuo",
    text: "Acompanhamento dedicado para que você alcance todo o potencial da sua operação.",
  },
];

export function Processo() {
  return (
    <section
      id="como-funciona"
      className="bg-surface-muted py-24 sm:py-32 border-y border-border"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Vamos crescer juntos?
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            Um processo simples e ágil do primeiro contato ao crescimento.
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s) => (
            <li
              key={s.n}
              className="relative rounded-2xl bg-surface border border-border p-6"
            >
              <div className="font-display text-3xl font-extrabold text-accent leading-none">
                {s.n}
              </div>
              <h3 className="mt-4 text-base font-semibold text-primary">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {s.text}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-sm text-muted-foreground">
          Condições sujeitas à análise. Soluções personalizadas conforme o
          perfil da operação.
        </p>
      </div>
    </section>
  );
}
