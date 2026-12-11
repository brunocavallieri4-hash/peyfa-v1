import Image from 'next/image'
import { Camera as Instagram } from 'lucide-react'
import { DELIVERIES, SITE } from '@/lib/site'

export function Deliveries() {
  return (
    <section id="entregas" className="bg-background py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <p className="font-heading text-sm font-semibold text-accent">Entregas reales</p>
            <h2 className="max-w-xl font-heading text-4xl font-bold leading-tight tracking-tight text-balance text-primary md:text-5xl">
              Productores que ya confiaron en nosotros
            </h2>
          </div>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 font-heading text-sm font-semibold text-primary hover:text-accent"
          >
            <Instagram className="size-5" aria-hidden />
            Ver más en @peyfa_
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {DELIVERIES.map((d) => (
            <li key={d.src}>
              <figure className="group flex flex-col gap-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
                  <Image
                    src={d.src}
                    alt={`${d.caption} en ${d.place}`}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2 top-2 rounded-sm bg-accent px-2 py-1 font-heading text-[11px] font-semibold text-accent-foreground">
                    Nueva entrega
                  </span>
                </div>
                <figcaption className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold text-foreground">{d.caption}</span>
                  <span className="text-sm text-muted-foreground">{d.place}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
