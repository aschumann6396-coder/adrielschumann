import { AlertCircle, Lightbulb } from "lucide-react";

export function DesafioSolucao() {
  return (
    <section className="bg-surface-muted py-24 sm:py-32 border-y border-border">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            O Diferencial
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            Desafio do Varejo vs. Solução Humacred
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-border bg-surface p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                  <AlertCircle className="h-6 w-6" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-primary">Desafio Atual</h3>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                  Poucos varejistas possuem operações de crédito estruturadas, perdendo a oportunidade de que produtos financeiros representem até <span className="font-semibold">50% do resultado total</span> do negócio.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-accent/30 bg-accent/5 p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20 text-accent">
                  <Lightbulb className="h-6 w-6" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-primary">Nossa Solução</h3>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                  Oferecemos uma operação de crédito própria, sem custos fixos elevados ou complexidade, com um <span className="font-semibold">modelo flexível e adaptável</span> à realidade de cada parceiro varejista.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
