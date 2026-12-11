import Image from 'next/image'
import { MessageCircle, Truck } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <Image
        src="/images/hero.png"
        alt="Tractor sembrando en un campo de Córdoba al atardecer"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-55"
      />
      <div className="absolute inset-0 -z-10 bg-ink/40" aria-hidden />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-end gap-8 px-4 pb-14 pt-24 md:justify-center md:pb-24">
        <p className="rise inline-flex w-fit items-center gap-2 rounded-sm bg-ink-foreground/10 px-3 py-1 text-sm font-medium backdrop-blur">
          <Truck className="size-4" aria-hidden />
          Monte Cristo · Arroyito · Envíos a todo el país
        </p>

        <h1 className="rise max-w-3xl font-heading text-5xl font-bold leading-[1.02] tracking-tight text-balance [animation-delay:80ms] md:text-7xl">
          Maquinaria agrícola, de productor a productor.
        </h1>

        <p className="rise max-w-xl text-lg leading-relaxed text-ink-foreground/85 text-pretty [animation-delay:160ms]">
          Sembradoras, palas cargadoras, neumáticos, tolvas y cabezales de marcas como Apache, Lonking, Pirelli y
          Geronzi. Contanos qué necesitás y te asesoramos.
        </p>

        <div className="rise flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
          <a
            href="#cotizar"
            className="inline-flex items-center justify-center chamfer bg-accent px-6 py-4 font-heading text-base font-semibold text-accent-foreground transition-colors hover:bg-[#a90d26]"
          >
            Pedí tu cotización
          </a>
          <a
            href={whatsappLink('Hola Peyfa! Vengo de la web y quiero hacer una consulta.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 chamfer border border-ink-foreground/40 px-6 py-4 font-heading text-base font-semibold transition-colors hover:bg-ink-foreground/10"
          >
            <MessageCircle className="size-5" aria-hidden />
            Escribinos por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
