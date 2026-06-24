export function Missao() {
  return (
    <section id="sobre" className="bg-primary text-primary-foreground py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Quem Somos: Nossa Missão
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold">
              Democratizando o Crédito no Varejo
            </h2>
            <p className="mt-6 text-lg text-white/80 leading-relaxed">
              A Humacred atua na ampliação do acesso ao crédito no varejo, comprometida em aumentar as vendas dos parceiros e democratizar o crédito por meio de tecnologia inclusiva, sempre com transparência e inovação.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary font-bold text-sm">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Tecnologia Inclusiva</h3>
                  <p className="mt-1 text-sm text-white/70">Ampliamos o acesso ao crédito com tecnologia inclusiva para todos os portes de varejo.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary font-bold text-sm">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Transparência e Inovação</h3>
                  <p className="mt-1 text-sm text-white/70">Operações claras, flexíveis e adaptadas à realidade de cada parceiro varejista.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary font-bold text-sm">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Crescimento Sustentável</h3>
                  <p className="mt-1 text-sm text-white/70">Relacionamentos de longo prazo baseados em confiança e resultados mútuos.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold mb-6">Huma de Humano</h3>
            <p className="text-lg text-white/80 leading-relaxed italic">
              "Por trás de cada CNPJ, existe uma história e um sonho que merece apoio verdadeiro."
            </p>
            <p className="mt-6 text-white/60 text-sm">
              Essa é a essência da Humacred. Diferente dos grandes bancos, aqui você é um parceiro genuíno, não um número em um sistema.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
