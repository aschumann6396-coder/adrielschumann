import {
  Store,
  Sofa,
  Smartphone,
  Sun,
  Bike,
  Layers,
} from "lucide-react";

const segs = [
  { icon: Store, label: "Varejo" },
  { icon: Sofa, label: "Móveis e eletrodomésticos" },
  { icon: Smartphone, label: "Celulares" },
  { icon: Sun, label: "Energia solar" },
  { icon: Bike, label: "Motos elétricas" },
  { icon: Layers, label: "Outros segmentos sob análise" },
];

export function Segmentos() {
  return (
    <section id="segmentos" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            Segmentos atendidos
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary">
            Atuação ampla, com soluções adaptadas a cada segmento.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {segs.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 hover:border-accent/40 transition"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-base font-semibold text-primary">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
