'use client'

import { useActionState, useEffect, useState } from 'react'
import { CheckCircle2, Loader2, Mail, MessageCircle, Phone } from 'lucide-react'
import { submitQuote, type QuoteState } from '@/app/actions'
import { INTERESTS, SITE, whatsappLink } from '@/lib/site'
import { useQuote } from '@/components/quote-context'

const initialState: QuoteState = { status: 'idle' }

const inputClass =
  'w-full rounded-md border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30 aria-[invalid=true]:border-destructive'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="text-sm font-medium text-destructive">
      {message}
    </p>
  )
}

export function QuoteForm() {
  const [state, formAction, pending] = useActionState(submitQuote, initialState)
  const { interest, detail } = useQuote()
  const [selected, setSelected] = useState<string>(interest)
  const [message, setMessage] = useState(detail)

  useEffect(() => {
    if (interest) setSelected(interest)
    setMessage(detail)
  }, [interest, detail])

  const errors = state.errors ?? {}

  return (
    <section id="cotizar" className="furrows scroll-mt-16 py-20 text-ink-foreground md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-5">
        <div className="flex flex-col gap-6 md:col-span-2">
          <p className="font-heading text-sm font-semibold text-accent">Cotizá sin vueltas</p>
          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl">
            Contanos qué necesitás
          </h2>
          <p className="leading-relaxed text-ink-foreground/80 text-pretty">
            Completá estos datos y te respondemos nosotros, los dueños. Si preferís, escribinos directo por WhatsApp o
            mail.
          </p>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href={whatsappLink('Hola Peyfa! Quiero pedir una cotización.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 hover:text-accent"
              >
                <MessageCircle className="size-5" aria-hidden /> WhatsApp {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`tel:+${SITE.whatsapp}`} className="inline-flex items-center gap-3 hover:text-accent">
                <Phone className="size-5" aria-hidden /> Llamanos
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-3 hover:text-accent">
                <Mail className="size-5" aria-hidden /> {SITE.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-md bg-card p-6 text-card-foreground shadow-xl md:col-span-3 md:p-8">
          {state.status === 'success' ? (
            <div className="flex flex-col items-start gap-4" role="status" aria-live="polite">
              <CheckCircle2 className="size-10 text-accent" aria-hidden />
              <h3 className="font-heading text-2xl font-semibold text-primary">Consulta recibida</h3>
              <p className="leading-relaxed text-muted-foreground">{state.message}</p>
              {state.whatsappUrl && (
                <a
                  href={state.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 chamfer bg-primary px-5 py-3 font-heading text-sm font-semibold text-primary-foreground"
                >
                  <MessageCircle className="size-5" aria-hidden />
                  ¿Apurado? Seguí por WhatsApp
                </a>
              )}
            </div>
          ) : (
            <form action={formAction} noValidate className="flex flex-col gap-5">
              <div className="absolute -left-[9999px]" aria-hidden>
                <label htmlFor="empresa_web">No completar</label>
                <input id="empresa_web" name="empresa_web" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="nombre" className="text-sm font-semibold">
                    Nombre y apellido
                  </label>
                  <input
                    id="nombre"
                    name="nombre"
                    autoComplete="name"
                    required
                    defaultValue={state.values?.nombre}
                    aria-invalid={!!errors.nombre}
                    aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                    className={inputClass}
                  />
                  <FieldError id="nombre-error" message={errors.nombre} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="telefono" className="text-sm font-semibold">
                    WhatsApp o teléfono
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="351 555 5555"
                    defaultValue={state.values?.telefono}
                    aria-invalid={!!errors.telefono}
                    aria-describedby={errors.telefono ? 'telefono-error' : undefined}
                    className={inputClass}
                  />
                  <FieldError id="telefono-error" message={errors.telefono} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="localidad" className="text-sm font-semibold">
                    Localidad y provincia
                  </label>
                  <input
                    id="localidad"
                    name="localidad"
                    autoComplete="address-level2"
                    required
                    placeholder="Monte Cristo, Córdoba"
                    defaultValue={state.values?.localidad}
                    aria-invalid={!!errors.localidad}
                    aria-describedby={errors.localidad ? 'localidad-error' : undefined}
                    className={inputClass}
                  />
                  <FieldError id="localidad-error" message={errors.localidad} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="interes" className="text-sm font-semibold">
                    ¿Qué te interesa?
                  </label>
                  <select
                    id="interes"
                    name="interes"
                    required
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    aria-invalid={!!errors.interes}
                    aria-describedby={errors.interes ? 'interes-error' : undefined}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Elegí una opción
                    </option>
                    {INTERESTS.map((i) => (
                      <option key={i} value={i}>
                        {i}
                      </option>
                    ))}
                  </select>
                  <FieldError id="interes-error" message={errors.interes} />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="mensaje" className="text-sm font-semibold">
                  Contanos un poco más <span className="font-normal text-muted-foreground">(opcional)</span>
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Modelo, hectáreas, para cuándo lo necesitás..."
                  aria-invalid={!!errors.mensaje}
                  aria-describedby={errors.mensaje ? 'mensaje-error' : undefined}
                  className={inputClass}
                />
                <FieldError id="mensaje-error" message={errors.mensaje} />
              </div>

              <div className="flex flex-col gap-2">
                <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                  <input
                    type="checkbox"
                    name="consentimiento"
                    required
                    aria-invalid={!!errors.consentimiento}
                    aria-describedby={errors.consentimiento ? 'consentimiento-error' : undefined}
                    className="mt-1 size-4 accent-accent"
                  />
                  <span>
                    Acepto que Peyfa use mis datos para responder mi consulta, según la{' '}
                    <a href="/legales#privacidad" className="font-semibold text-primary underline">
                      política de privacidad
                    </a>{' '}
                    (Ley 25.326).
                  </span>
                </label>
                <FieldError id="consentimiento-error" message={errors.consentimiento} />
              </div>

              {state.status === 'error' && (
                <p role="alert" className="text-sm font-semibold text-destructive">
                  {state.message}
                </p>
              )}

              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center justify-center gap-2 chamfer bg-accent px-6 py-4 font-heading text-base font-semibold text-accent-foreground transition-colors hover:bg-[#a90d26] disabled:opacity-60"
              >
                {pending && <Loader2 className="size-5 animate-spin" aria-hidden />}
                {pending ? 'Enviando...' : 'Enviar consulta'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
