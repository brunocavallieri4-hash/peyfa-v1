import { Handshake, MessagesSquare, Wrench } from 'lucide-react'

const SERVICES = [
  {
    icon: MessagesSquare,
    title: 'Asesoramiento',
    text: 'Te ayudamos a elegir el equipo justo para tu campo, tu escala y tu bolsillo.',
  },
  {
    icon: Handshake,
    title: 'Venta',
    text: 'Marcas oficiales, opciones de financiación y entrega en tu campo, en cualquier punto del país.',
  },
  {
    icon: Wrench,
    title: 'Servicio técnico',
    text: 'Servicio técnico especializado y repuestos para que la máquina no pare en plena campaña.',
  },
]

export function Services() {
  return (
    <section aria-labelledby="servicios-titulo" className="furrows py-20 text-ink-foreground md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4">
        <h2
          id="servicios-titulo"
          className="max-w-2xl font-heading text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl"
        >
          Te acompañamos <span className="text-accent">de punta a punta</span>
        </h2>
        <ul className="grid gap-px overflow-hidden rounded-md bg-ink-foreground/15 md:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-4 bg-ink p-8">
              <Icon className="size-8 text-accent" aria-hidden />
              <h3 className="font-heading text-2xl font-semibold">{title}</h3>
              <p className="leading-relaxed text-ink-foreground/75">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
