/**
 * Authentic Indian FSSAI-style Vegetarian (green dot-in-square)
 * and Non-Vegetarian (red-brown dot-in-square) dietary indicator.
 */
export default function DietaryMark({ isVeg, showLabel = false, className = '' }) {
  const label = isVeg ? 'Vegetarian' : 'Non-Vegetarian'
  const borderColor = isVeg ? 'border-[#15803D]' : 'border-[#9B2C2C]'
  const dotColor = isVeg ? 'bg-[#15803D]' : 'bg-[#9B2C2C]'
  const textColor = isVeg ? 'text-[#15803D]' : 'text-[#9B2C2C]'

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`} title={label}>
      <span
        aria-label={label}
        role="img"
        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border-[1.5px] bg-white/80 ${borderColor}`}
      >
        <span className={`h-2 w-2 rounded-full ${dotColor}`} />
      </span>
      {showLabel && (
        <span className={`text-xs font-medium ${textColor}`}>{isVeg ? 'Veg' : 'Non-Veg'}</span>
      )}
    </span>
  )
}
