import { useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Users,
  Edit3,
} from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'
import { buildReservationWhatsAppUrl } from '../utils/whatsapp'

function getTodayIsoDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatReadableDate(isoDate) {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-').map(Number)
  const dateObj = new Date(year, month - 1, day)
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function ReservationSection() {
  const { reservation, contact } = restaurantConfig
  const todayIso = getTodayIsoDate()

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: todayIso,
    timeSlot: reservation.timeSlots[5] || reservation.timeSlots[0],
    partySize: reservation.partySizes[1] || '2 Guests',
    specialRequests: '',
  })

  const [errors, setErrors] = useState({})
  const [submittedBooking, setSubmittedBooking] = useState(null)

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  function validateForm() {
    const nextErrors = {}
    const currentTodayIso = getTodayIsoDate()

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter the guest name (at least 2 characters).'
    }

    const trimmedPhone = formData.phone.trim()
    const digitsOnly = trimmedPhone.replace(/\D/g, '')
    const hasValidPhoneFormat = /^\+?[\d\s().-]+$/.test(trimmedPhone)
    const hasAllIdenticalDigits = /^(\d)\1+$/.test(digitsOnly)
    if (
      !hasValidPhoneFormat ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 13 ||
      hasAllIdenticalDigits
    ) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number (optional +91 code).'
    }

    if (!formData.date) {
      nextErrors.date = 'Please choose a reservation date.'
    } else if (formData.date < currentTodayIso) {
      nextErrors.date = 'Please choose today or a future date.'
    }

    if (!formData.timeSlot) {
      nextErrors.timeSlot = 'Please select a preferred time slot.'
    }

    if (!formData.partySize) {
      nextErrors.partySize = 'Please select your party size.'
    }

    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateForm()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setSubmittedBooking({
      ...formData,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      formattedDate: formatReadableDate(formData.date),
    })
  }

  const whatsappBookingHref = submittedBooking
    ? buildReservationWhatsAppUrl({
        ...submittedBooking,
        date: submittedBooking.formattedDate || submittedBooking.date,
      })
    : '#'

  return (
    <section id="reserve" className="bg-espresso py-14 text-cream sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        {/* Left Editorial Invite */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
            {reservation.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight tracking-tight text-cream sm:text-4xl">
            {reservation.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/80 sm:text-base">
            {reservation.subtitle}
          </p>

          <ul className="mt-7 space-y-3 border-t border-cream/15 pt-6 text-sm text-cream/85">
            <li className="flex items-center gap-3">
              <Users className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <span>
                {reservation.highlights?.[0] ||
                  'Intimate tables for 2, courtyard booths, and groups of 10+'}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <span>
                {reservation.highlights?.[1] ||
                  'Instant host confirmation via WhatsApp during café hours'}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <span>
                Prefer calling? Reach us at{' '}
                <a
                  href={contact.phoneHref}
                  className="font-semibold text-cream underline decoration-terracotta/70 underline-offset-4 transition-colors hover:text-terracotta"
                >
                  {contact.phoneDisplay}
                </a>
              </span>
            </li>
          </ul>
        </div>

        {/* Right Card: Form OR Compiled Booking Summary */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-cream p-6 text-espresso shadow-2xl sm:p-8">
            {!submittedBooking ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Guest Name */}
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/80"
                    >
                      Guest Name <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="e.g., Ananya Rao"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-2 focus:ring-terracotta ${
                        errors.name ? 'border-[#9B2C2C]' : 'border-espresso/15'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/80"
                    >
                      Phone Number <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="e.g., +91 98450 12345"
                      aria-invalid={Boolean(errors.phone)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-2 focus:ring-terracotta ${
                        errors.phone ? 'border-[#9B2C2C]' : 'border-espresso/15'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {/* Date */}
                  <div>
                    <label
                      htmlFor="reserve-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/80"
                    >
                      Date <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="reserve-date"
                      type="date"
                      min={todayIso}
                      value={formData.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta ${
                        errors.date ? 'border-[#9B2C2C]' : 'border-espresso/15'
                      }`}
                    />
                    {errors.date && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Time Slot */}
                  <div>
                    <label
                      htmlFor="reserve-time"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/80"
                    >
                      Time Slot <span className="text-terracotta">*</span>
                    </label>
                    <select
                      id="reserve-time"
                      value={formData.timeSlot}
                      onChange={(e) => handleChange('timeSlot', e.target.value)}
                      aria-invalid={Boolean(errors.timeSlot)}
                      className="mt-1.5 w-full rounded-xl border border-espresso/15 bg-white px-3 py-2.5 text-sm text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta"
                    >
                      {reservation.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.timeSlot && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                        {errors.timeSlot}
                      </p>
                    )}
                  </div>

                  {/* Party Size */}
                  <div>
                    <label
                      htmlFor="party-size"
                      className="block text-xs font-semibold uppercase tracking-wider text-espresso/80"
                    >
                      Party Size <span className="text-terracotta">*</span>
                    </label>
                    <select
                      id="party-size"
                      value={formData.partySize}
                      onChange={(e) => handleChange('partySize', e.target.value)}
                      aria-invalid={Boolean(errors.partySize)}
                      className="mt-1.5 w-full rounded-xl border border-espresso/15 bg-white px-3 py-2.5 text-sm text-espresso focus:outline-none focus:ring-2 focus:ring-terracotta"
                    >
                      {reservation.partySizes.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                    {errors.partySize && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9B2C2C]">
                        {errors.partySize}
                      </p>
                    )}
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label
                    htmlFor="special-requests"
                    className="block text-xs font-semibold uppercase tracking-wider text-espresso/80"
                  >
                    Special Requests <span className="font-normal text-espresso/65">(Optional)</span>
                  </label>
                  <textarea
                    id="special-requests"
                    rows={2}
                    value={formData.specialRequests}
                    onChange={(e) => handleChange('specialRequests', e.target.value)}
                    placeholder="Courtyard pet-friendly table, birthday dessert, high chair, or dietary notes..."
                    className="mt-1.5 w-full rounded-xl border border-espresso/15 bg-white px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-2 focus:ring-terracotta"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-terracotta-dark hover:shadow-md"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Prepare Reservation Summary</span>
                </button>
              </form>
            ) : (
              /* Compiled Booking Summary */
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4 border-b border-espresso/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-light text-sage">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-espresso">
                        Your Table Request is Ready
                      </h3>
                      <p className="text-xs text-espresso/70">
                        Tap below to send these exact details to our WhatsApp desk.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedBooking(null)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-espresso/15 px-3 py-1.5 text-xs font-semibold text-espresso/80 transition-colors hover:bg-cream-dark"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>

                <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-espresso/10 bg-white/80 p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-espresso/65">
                      Guest Name
                    </dt>
                    <dd className="mt-0.5 font-semibold text-espresso">{submittedBooking.name}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-espresso/65">
                      Phone Number
                    </dt>
                    <dd className="mt-0.5 font-semibold text-espresso">{submittedBooking.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-espresso/65">
                      Date
                    </dt>
                    <dd className="mt-0.5 font-semibold text-espresso">
                      {submittedBooking.formattedDate}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-espresso/65">
                      Time &amp; Party Size
                    </dt>
                    <dd className="mt-0.5 font-semibold text-espresso">
                      {submittedBooking.timeSlot} · {submittedBooking.partySize}
                    </dd>
                  </div>
                  {submittedBooking.specialRequests.trim() && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-espresso/65">
                        Special Requests
                      </dt>
                      <dd className="mt-0.5 text-espresso/85">
                        {submittedBooking.specialRequests.trim()}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappBookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-sage px-6 py-3.5 text-sm font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-espresso"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Confirm Table on WhatsApp</span>
                  </a>

                  <a
                    href={contact.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-espresso/20 bg-white px-5 py-3.5 text-sm font-semibold text-espresso transition-colors hover:bg-cream-dark"
                  >
                    <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    <span>Call Restaurant</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
