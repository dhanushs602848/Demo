import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'
import { buildQuickBookingWhatsAppUrl } from '../utils/whatsapp'

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export default function LocationFooter() {
  const { brand, location, hours, contact } = restaurantConfig

  return (
    <footer id="visit" className="bg-cream pt-14 pb-28 text-espresso md:pb-12 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-espresso/12 pb-12 md:grid-cols-3">
          {/* Address & Directions */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              Visit Us
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-espresso">
              {brand.name}
            </h2>

            <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-espresso/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p>{location.addressLine1}</p>
                <p>{location.addressLine2}</p>
                <p className="mt-1 text-xs text-espresso/75">{location.landmark}</p>
              </div>
            </div>

            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-white px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Opening Hours */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              Opening Hours
            </p>
            <div className="mt-4 space-y-2.5">
              {hours.schedule.map((item) => (
                <div
                  key={item.days}
                  className="flex items-center justify-between border-b border-espresso/8 pb-2 text-sm"
                >
                  <span className="font-medium text-espresso/80">{item.days}</span>
                  <span className="font-semibold text-espresso">{item.time}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-espresso/75">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
              <span>{hours.kitchenNote}</span>
            </p>
          </div>

          {/* Direct Contact */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              Reservations &amp; Enquiries
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={contact.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-espresso transition-colors hover:text-terracotta"
              >
                <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>{contact.phoneDisplay}</span>
              </a>

              <a
                href={buildQuickBookingWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-medium text-espresso/85 transition-colors hover:text-terracotta"
              >
                <MessageCircle className="h-4 w-4 text-sage" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-medium text-espresso/85 transition-colors hover:text-terracotta"
              >
                <InstagramIcon className="h-4 w-4 text-terracotta" />
                <span>{contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Studio Credit */}
        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-espresso/75 sm:flex-row sm:items-center">
          <p>{brand.studioCredit.note}</p>
          <p className="shrink-0 font-medium text-espresso/85">
            Demo Website by <span className="text-terracotta-dark">{brand.studioCredit.studioName}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
