export function Missao() {
  return (
    <section className="bg-primary text-primary-foreground py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              Sobre a Humacred
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold">
              Especialistas em Crédito para o Varejo
            </h2>
            <p className="mt-6 text-lg text-white/80 leading-relaxed">
              Somos uma financeira focada no crescimento sustentável do seu negócio. Atuamos com crédito direcionado ao lojista, com processos ágeis e condições que respeitam a realidade do comércio.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary font-bold text-sm">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Democracia de Crédito</h3>
                  <p className="mt-1 text-sm text-white/70">Ampliamos o acesso ao crédito com tecnologia inclusiva e transparência.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary font-bold text-sm">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Tecnologia a Serviço das Pessoas</h3>
                  <p className="mt-1 text-sm text-white/70">Análise de dados avançada para decisões rápidas e seguras.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-primary font-bold text-sm">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-white">Crescimento Conjunto</h3>
                  <p className="mt-1 text-sm text-white/70">Seu sucesso é nosso sucesso. Somos parceiros estratégicos.</p>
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
