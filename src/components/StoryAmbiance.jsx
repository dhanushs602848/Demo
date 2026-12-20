import { Coffee, Flame, Trees } from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'
import SafeImage from './SafeImage'

const iconMap = {
  Coffee,
  Flame,
  Trees,
}

export default function StoryAmbiance() {
  const { story } = restaurantConfig

  return (
    <section id="story" className="border-b border-espresso/10 bg-cream-dark/45 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Story Copy */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              {story.eyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-espresso sm:text-4xl">
              {story.title}
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-espresso/80 sm:text-base lg:col-span-7">
            {story.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* 3-Card Highlight Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {story.highlights.map((highlight) => {
            const IconComponent = iconMap[highlight.icon] || Coffee
            return (
              <div
                key={highlight.id}
                className="rounded-2xl border border-espresso/10 bg-cream p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/30 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-terracotta/12 text-terracotta">
                  <IconComponent className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-espresso">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/75">
                  {highlight.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Ambiance Gallery Grid */}
        <div id="ambiance" className="mt-14 scroll-mt-24 sm:mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
                {story.ambianceEyebrow || 'Ambiance & Space'}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                {story.ambianceTitle || 'Inside Our Dining Space'}
              </h3>
            </div>
            <p className="text-xs font-medium text-espresso/70 sm:text-sm">
              {story.ambianceSubtitle || 'Courtyard tables · Espresso bar · Evening hearth'}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {story.gallery.map((photo) => (
              <figure
                key={photo.id}
                className="group overflow-hidden rounded-2xl border border-espresso/10 bg-cream shadow-xs"
              >
                <div className="overflow-hidden">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-4 py-3">
                  <p className="font-serif text-sm font-semibold text-espresso">{photo.title}</p>
                  <p className="mt-0.5 text-xs text-espresso/65">{photo.subtitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
