import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'
import { buildQuickBookingWhatsAppUrl } from '../utils/whatsapp'
import SafeImage from './SafeImage'

export default function Hero() {
  const { hero, hours, brand } = restaurantConfig
  const whatsappHref = buildQuickBookingWhatsAppUrl()

  return (
    <section className="relative overflow-hidden border-b border-espresso/10 bg-cream">
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left Copy Column */}
        <div className="lg:col-span-6">
          {/* Daily Hours Badge */}
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sage/25 bg-sage-light px-3.5 py-1.5 text-xs font-semibold text-sage">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
            </span>
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{hours.dailyBadge}</span>
          </div>

          <p className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </p>

          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-espresso sm:text-5xl lg:text-[3.4rem]">
            {hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-espresso/75 sm:text-lg">
            {hero.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-espresso px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-espresso-light hover:shadow-md"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-terracotta bg-cream px-6 py-3.5 text-sm font-semibold text-terracotta transition-all duration-200 hover:bg-terracotta hover:text-cream"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{hero.secondaryCta}</span>
            </a>
          </div>

          {/* Quick Trust Line */}
          {hero.trustPoints?.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-espresso/10 pt-5 text-xs font-medium text-espresso/70 sm:gap-x-6">
              {hero.trustPoints.map((point, index) => (
                <span key={point} className="inline-flex items-center gap-4 sm:gap-6">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-terracotta">
                      •
                    </span>
                  )}
                  <span>{point}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Right Editorial Visual Column */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="overflow-hidden rounded-3xl border border-espresso/10 bg-cream-dark shadow-xl">
              <SafeImage
                src={hero.image}
                alt={hero.imageAlt}
                fallbackTitle={hero.floatingCaptionTitle || brand.name}
                loading="eager"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.02] sm:aspect-[5/4]"
              />
            </div>

            {/* Clean Editorial Caption Pill */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-espresso/10 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-sm sm:absolute sm:bottom-4 sm:left-4 sm:right-4 sm:mt-0">
              <div>
                <p className="font-serif text-sm font-semibold text-espresso">
                  {hero.floatingCaptionTitle}
                </p>
                <p className="text-xs text-espresso/70">{hero.floatingCaptionSubtitle}</p>
              </div>
              <a
                href="#reserve"
                className="shrink-0 rounded-full bg-terracotta/12 px-3 py-1.5 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
              >
                Reserve
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
