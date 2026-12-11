import { Clock, MapPin, Navigation, Truck } from 'lucide-react'
import { BRANCHES, SITE } from '@/lib/site'

export function Branches() {
  return (
    <section id="sucursales" className="bg-background py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4">
        <div className="flex flex-col gap-4">
          <p className="font-heading text-sm font-semibold text-accent">Dónde estamos</p>
          <h2 className="max-w-2xl font-heading text-4xl font-bold leading-tight tracking-tight text-balance text-primary md:text-5xl">
            Vení a vernos o te lo llevamos
          </h2>
        </div>

        <ul className="grid gap-6 md:grid-cols-2">
          {BRANCHES.map((b) => (
            <li key={b.name} className="flex flex-col overflow-hidden rounded-md border border-border bg-card">
              <iframe
                title={`Mapa de la sucursal ${b.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0 grayscale-[30%]"
              />
              <div className="flex flex-col gap-4 p-6">
                <div className="flex flex-col gap-1">
                  <span className="font-heading text-xs font-semibold text-accent">
                    {b.label}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-primary">{b.name}</h3>
                </div>
                <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <MapPin className="size-4 text-primary" aria-hidden /> {b.address}
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="size-4 text-primary" aria-hidden /> {SITE.hours}
                  </li>
                </ul>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(b.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 chamfer border-2 border-primary px-4 py-2 font-heading text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Navigation className="size-4" aria-hidden />
                  Cómo llegar
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 rounded-md bg-primary p-6 text-primary-foreground md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex items-center gap-4">
            <Truck className="size-10 shrink-0 text-accent" aria-hidden />
            <div className="flex flex-col gap-1">
              <p className="font-heading text-xl font-bold">Envíos a todo el país</p>
              <p className="text-sm leading-relaxed text-primary-foreground/80">
                Llevamos tu equipo hasta el campo. Consultá también opciones de financiación.
              </p>
            </div>
          </div>
          <a
            href="#cotizar"
            className="inline-flex w-fit items-center justify-center chamfer bg-accent px-5 py-3 font-heading text-sm font-semibold text-accent-foreground"
          >
            Consultar envío y financiación
          </a>
        </div>
      </div>
    </section>
  )
}
