import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink('Hola Peyfa! Vengo de la web y quiero hacer una consulta.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-4 font-heading text-sm font-semibold text-accent-foreground shadow-lg shadow-ink/30 transition-colors hover:bg-[#a90d26]"
    >
      <MessageCircle className="size-6" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
