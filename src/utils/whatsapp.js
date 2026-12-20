import { restaurantConfig } from '../config/restaurantConfig'

/**
 * Generates a properly URL-encoded wa.me link for the configured restaurant WhatsApp number.
 */
export function buildWhatsAppUrl(message) {
  const cleanNumber = restaurantConfig.contact.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
}

/**
 * Pre-filled message for quick hero / sticky bar WhatsApp booking enquiries.
 */
export function buildQuickBookingWhatsAppUrl() {
  const message = `Hi ${restaurantConfig.brand.name}, I would like to book a table. Could you please share available slots?`
  return buildWhatsAppUrl(message)
}

/**
 * Pre-filled message for takeaway orders from the interactive menu.
 */
export function buildTakeawayWhatsAppUrl(selectedItems = []) {
  if (!selectedItems.length) {
    const message = `Hi ${restaurantConfig.brand.name}, I'd like to place a takeaway order from your menu. Please assist!`
    return buildWhatsAppUrl(message)
  }

  const lines = selectedItems.map(
    (item) => `• ${item.quantity}x ${item.name} (₹${item.price * item.quantity})`,
  )
  const total = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const message = [
    `Hi ${restaurantConfig.brand.name}, I would like to order for takeaway:`,
    '',
    ...lines,
    '',
    `Estimated Total: ₹${total}`,
    'Please confirm pickup time!',
  ].join('\n')

  return buildWhatsAppUrl(message)
}

/**
 * Compiles validated reservation form data into a structured WhatsApp confirmation message.
 */
export function buildReservationWhatsAppUrl(booking) {
  const lines = [
    `Hello ${restaurantConfig.brand.name}, I'd like to confirm a table reservation:`,
    '',
    `• Guest Name: ${booking.name}`,
    `• Phone: ${booking.phone}`,
    `• Date: ${booking.date}`,
    `• Time Slot: ${booking.timeSlot}`,
    `• Party Size: ${booking.partySize}`,
  ]

  if (booking.specialRequests && booking.specialRequests.trim()) {
    lines.push(`• Special Requests: ${booking.specialRequests.trim()}`)
  }

  lines.push('', 'Looking forward to dining with you!')

  return buildWhatsAppUrl(lines.join('\n'))
}
