import { useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'

/**
 * Renders an image with a warm editorial fallback if loading fails.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) {
  const [failedSrc, setFailedSrc] = useState(null)
  const hasError = !src || failedSrc === src
  const displayTitle = fallbackTitle || alt
  const showBrandSubtitle =
    Boolean(restaurantConfig.brand.name) && displayTitle !== restaurantConfig.brand.name

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-cream-dark via-cream to-terracotta/15 p-6 text-center text-espresso/75 ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-terracotta/30 bg-cream text-terracotta">
          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-serif text-sm font-medium text-espresso">{displayTitle}</p>
        {showBrandSubtitle && (
          <p className="mt-1 text-xs text-espresso/75">{restaurantConfig.brand.name}</p>
        )}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  )
}
