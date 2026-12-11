import Image from 'next/image'

const VALUES = [
  { title: 'Compromiso', text: 'Cumplimos lo que hablamos y estamos cuando nos necesitás, antes y después de la compra.' },
  { title: 'Innovación', text: 'Traemos equipos y marcas que probamos en nuestro propio campo.' },
  { title: 'Cercanía', text: 'Hablás directo con los dueños. Sin vueltas, sin call center.' },
]

export function About() {
  return (
    <section id="nosotros" className="bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2 md:items-center">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md md:aspect-[4/5]">
          <Image
            src="/images/nosotros.jpg"
            alt="Los dueños de Peyfa con una gorra de la marca frente al predio"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-6">
          <p className="font-heading text-sm font-semibold text-accent">Quiénes somos</p>
          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-balance text-primary md:text-5xl">
            También somos productores. Vivimos lo mismo que vos.
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Peyfa nació como una empresa familiar en Monte Cristo, Córdoba. Trabajamos la tierra todos los días, así que
            sabemos lo que significa una siembra que no puede esperar o una máquina que tiene que andar. Por eso
            elegimos cada equipo como si fuera para nuestro campo.
          </p>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Hoy atendemos desde Monte Cristo y Arroyito, y enviamos a productores de todo el país.
          </p>

          <ul className="mt-2 grid gap-4 sm:grid-cols-3">
            {VALUES.map((v) => (
              <li key={v.title} className="flex flex-col gap-2 border-t-4 border-primary pt-4">
                <h3 className="font-heading text-lg font-semibold text-primary">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
