import { MapPin, Users, Handshake } from "lucide-react";

const items = [
  {
    icon: MapPin,
    title: "Presença Estratégica",
    text: "Atuamos em cidades estratégicas com planos de crescimento nacional.",
  },
  {
    icon: Users,
    title: "Todos os Portes",
    text: "Atendemos varejistas de pequeno, médio e grande porte com soluções adaptadas.",
  },
  {
    icon: Handshake,
    title: "Parcerias Duradouras",
    text: "Fomentamos relacionamentos de longo prazo baseados em confiança e resultados mútuos.",
  },
];

export function AlcanceParcerias() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Nosso Alcance
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            Alcance e Parcerias
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-primary">
                {title}
              </h3>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
