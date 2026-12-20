import { MessageCircle, Phone, Utensils } from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'
import { buildQuickBookingWhatsAppUrl } from '../utils/whatsapp'

/**
 * Sticky quick-action bar visible on mobile viewports only.
 */
export default function MobileStickyBar() {
  return (
    <div
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-espresso/12 bg-cream/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(24,20,18,0.08)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={restaurantConfig.contact.phoneHref}
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-espresso/12 bg-white py-2 text-[11px] font-semibold text-espresso transition-colors active:bg-cream-dark"
        >
          <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href="#menu"
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl border border-espresso/12 bg-white py-2 text-[11px] font-semibold text-espresso transition-colors active:bg-cream-dark"
        >
          <Utensils className="h-4 w-4 text-espresso" aria-hidden="true" />
          <span>Menu</span>
        </a>

        <a
          href={buildQuickBookingWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-col items-center justify-center gap-1 rounded-xl bg-terracotta py-2 text-[11px] font-semibold text-cream shadow-xs transition-colors active:bg-terracotta-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </div>
  )
}
