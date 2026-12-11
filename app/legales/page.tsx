import type { Metadata } from 'next'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacidad, cookies y términos',
  description: 'Política de privacidad, uso de cookies y términos del sitio de Peyfa Maquinarias.',
  alternates: { canonical: '/legales' },
}

export default function LegalesPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-16">
      <a href="/" className="text-sm font-semibold text-primary underline">
        Volver al inicio
      </a>
      <h1 className="font-heading text-4xl font-bold tracking-tight text-primary">Legales</h1>
      <p className="rounded-md bg-secondary p-4 text-sm leading-relaxed text-muted-foreground">
        Texto preliminar. Debe ser revisado por un profesional antes de publicar.
      </p>

      <section id="privacidad" className="flex flex-col gap-3">
        <h2 className="font-heading text-2xl font-semibold text-primary">Política de privacidad</h2>
        <p className="leading-relaxed text-muted-foreground">
          Los datos que completás en el formulario (nombre, teléfono, localidad y consulta) se usan únicamente para
          responder tu pedido de cotización. No los vendemos ni compartimos con terceros. Podés ejercer tus derechos de
          acceso, rectificación y supresión escribiendo a {SITE.email}, conforme a la Ley 25.326 de Protección de Datos
          Personales. La Agencia de Acceso a la Información Pública es el órgano de control de la ley.
        </p>
      </section>

      <section id="cookies" className="flex flex-col gap-3">
        <h2 className="font-heading text-2xl font-semibold text-primary">Cookies</h2>
        <p className="leading-relaxed text-muted-foreground">
          Este sitio puede usar cookies analíticas para entender cómo se usa y mejorarlo. Podés deshabilitarlas desde la
          configuración de tu navegador.
        </p>
      </section>

      <section id="terminos" className="flex flex-col gap-3">
        <h2 className="font-heading text-2xl font-semibold text-primary">Términos de uso</h2>
        <p className="leading-relaxed text-muted-foreground">
          La información publicada es orientativa y no constituye una oferta. Precios, disponibilidad y condiciones de
          financiación se informan al momento de cotizar.
        </p>
      </section>
    </main>
  )
}
