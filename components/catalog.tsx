'use client'

import { ArrowRight } from 'lucide-react'
import { BRANDS, CATEGORIES } from '@/lib/site'
import { useQuote } from '@/components/quote-context'

export function Catalog() {
  const { requestQuote } = useQuote()

  return (
    <section id="productos" className="bg-secondary py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4">
        <div className="flex flex-col gap-4">
          <p className="font-heading text-sm font-semibold text-accent">Qué ofrecemos</p>
          <h2 className="max-w-2xl font-heading text-4xl font-bold leading-tight tracking-tight text-balance text-primary md:text-5xl">
            Todo lo que tu campo necesita
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
            No publicamos precios porque cada campo es distinto. Contanos qué buscás y te armamos una propuesta a
            medida.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <li key={c.title} className="flex flex-col justify-between gap-6 rounded-md bg-card p-6 shadow-sm">
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-xl font-semibold text-primary">{c.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.description}</p>
              </div>
              <button
                type="button"
                onClick={() => requestQuote(c.title)}
                className="inline-flex w-fit items-center gap-2 font-heading text-sm font-semibold text-accent hover:underline"
              >
                Consultar
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-6 rounded-md bg-primary p-6 text-primary-foreground">
            <div className="flex flex-col gap-2">
              <h3 className="font-heading text-xl font-semibold">¿Buscás algo más?</h3>
              <p className="text-sm leading-relaxed text-primary-foreground/80">
                Si no lo ves acá, preguntanos igual. Lo conseguimos.
              </p>
            </div>
            <button
              type="button"
              onClick={() => requestQuote('Otro')}
              className="inline-flex w-fit items-center gap-2 chamfer bg-accent px-4 py-2 font-heading text-sm font-semibold text-accent-foreground"
            >
              Consultanos
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </li>
        </ul>

        <div className="flex flex-col gap-6">
          <h3 className="font-heading text-lg font-semibold text-primary">
            Marcas que representamos
          </h3>
          <ul className="flex flex-wrap gap-3">
            {BRANDS.map((brand) => (
              <li key={brand}>
                <button
                  type="button"
                  onClick={() => requestQuote('Maquinaria agrícola', `Me interesa la marca ${brand}.`)}
                  className="chamfer border-2 border-primary bg-card px-5 py-3 font-heading text-base font-bold tracking-tight text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  aria-label={`Consultar por ${brand}`}
                >
                  {brand}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
