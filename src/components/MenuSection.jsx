import { useMemo, useState } from 'react'
import { MessageCircle, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react'
import { restaurantConfig } from '../config/restaurantConfig'
import { menuCategories, menuItems } from '../data/menu'
import { buildTakeawayWhatsAppUrl } from '../utils/whatsapp'
import DietaryMark from './DietaryMark'

export default function MenuSection() {
  const { menu: menuCopy = {} } = restaurantConfig
  const [activeCategory, setActiveCategory] = useState('all')
  const [vegOnly, setVegOnly] = useState(false)
  const [takeawayQuantities, setTakeawayQuantities] = useState({})

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory
      const matchesVeg = !vegOnly || item.isVeg
      return matchesCategory && matchesVeg
    })
  }, [activeCategory, vegOnly])

  const selectedTakeawayItems = useMemo(() => {
    return menuItems
      .filter((item) => (takeawayQuantities[item.id] || 0) > 0)
      .map((item) => ({
        ...item,
        quantity: takeawayQuantities[item.id],
      }))
  }, [takeawayQuantities])

  const totalTakeawayCount = useMemo(
    () => selectedTakeawayItems.reduce((sum, item) => sum + item.quantity, 0),
    [selectedTakeawayItems],
  )

  const totalTakeawayAmount = useMemo(
    () => selectedTakeawayItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [selectedTakeawayItems],
  )

  const takeawayHref = buildTakeawayWhatsAppUrl(selectedTakeawayItems)

  function updateQuantity(itemId, delta) {
    setTakeawayQuantities((prev) => {
      const nextQty = Math.max(0, (prev[itemId] || 0) + delta)
      if (nextQty === 0) {
        const updated = { ...prev }
        delete updated[itemId]
        return updated
      }
      return { ...prev, [itemId]: nextQty }
    })
  }

  return (
    <section id="menu" className="border-b border-espresso/10 bg-cream py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Direct Takeaway CTA */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-terracotta">
              {menuCopy.eyebrow || 'Fresh From Our Roastery & Hearth'}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              {menuCopy.title || 'Crafted for Slow Sipping & Shared Plates'}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-espresso/75 sm:text-base">
              {menuCopy.subtitle ||
                'All prices in INR (₹). Filter by course or switch to Pure Veg—tap any dish to build a takeaway bag or send an enquiry directly on WhatsApp.'}
            </p>
          </div>

          <a
            href={takeawayHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-sage px-5 py-3 text-sm font-semibold text-cream shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-espresso hover:shadow-md"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {totalTakeawayCount > 0
                ? `Order ${totalTakeawayCount} Item${totalTakeawayCount > 1 ? 's' : ''} on WhatsApp (₹${totalTakeawayAmount.toLocaleString('en-IN')})`
                : 'Order for Takeaway on WhatsApp'}
            </span>
          </a>
        </div>

        {/* Category Tabs + Pure Veg Toggle */}
        <div className="mt-8 flex flex-col gap-4 border-y border-espresso/10 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {menuCategories.map((category) => {
              const isActive = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  id={`menu-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="menu-tabpanel"
                  onClick={() => setActiveCategory(category.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    isActive
                      ? 'bg-espresso text-cream shadow-sm'
                      : 'border border-espresso/15 bg-white/70 text-espresso/80 hover:border-terracotta/40 hover:text-espresso'
                  }`}
                >
                  {category.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span aria-live="polite" className="text-xs font-medium text-espresso/70">
              Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
            </span>

            {/* Pure Veg Only Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={vegOnly}
              onClick={() => setVegOnly((prev) => !prev)}
              className={`inline-flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                vegOnly
                  ? 'border-[#15803D] bg-[#E8F5EC] text-[#14532D] shadow-xs'
                  : 'border-espresso/15 bg-white/80 text-espresso/80 hover:border-espresso/30'
              }`}
            >
              <DietaryMark isVeg />
              <span>Pure Veg Only</span>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                  vegOnly ? 'bg-[#15803D]' : 'bg-espresso/20'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform ${
                    vegOnly ? 'translate-x-[18px]' : 'translate-x-1'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Menu Cards Grid */}
        <div
          id="menu-tabpanel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
        >
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-espresso/20 bg-cream-dark/40 px-6 py-12 text-center">
            <p className="font-serif text-lg font-medium text-espresso">
              No dishes match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all')
                setVegOnly(false)
              }}
              className="mt-4 rounded-full bg-espresso px-5 py-2 text-xs font-semibold text-cream hover:bg-terracotta"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
            {filteredItems.map((item) => {
              const qty = takeawayQuantities[item.id] || 0
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-espresso/10 bg-white/80 p-5 shadow-xs transition-all duration-200 hover:border-terracotta/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-2.5">
                        <DietaryMark isVeg={item.isVeg} className="mt-1" />
                        <div>
                          <h3 className="font-serif text-lg font-semibold leading-snug text-espresso">
                            {item.name}
                          </h3>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2">
                            {item.isChefsSpecial && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-terracotta/12 px-2.5 py-0.5 text-[11px] font-semibold text-terracotta">
                                <Sparkles className="h-3 w-3" aria-hidden="true" />
                                Chef&apos;s Special
                              </span>
                            )}
                            {item.note && (
                              <span className="rounded-full bg-cream-dark px-2.5 py-0.5 text-[11px] font-medium text-espresso/75">
                                {item.note}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <span className="shrink-0 font-sans text-base font-bold tabular-nums text-espresso">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-espresso/75">
                      {item.description}
                    </p>
                  </div>

                  {/* Subtle Takeaway Quick-Select Row */}
                  <div className="mt-4 flex items-center justify-between border-t border-espresso/8 pt-3">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-espresso/65">
                      {item.isVeg ? 'Veg' : 'Non-Veg'} · Dine-in &amp; Takeaway
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-espresso/15 bg-cream px-3 py-1 text-xs font-semibold text-espresso transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add to Takeaway</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta/10 px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[1.25rem] text-center text-xs font-bold tabular-nums text-espresso">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-terracotta transition-colors hover:bg-terracotta hover:text-cream"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
        </div>

        {/* Active Takeaway Summary Strip when items are selected */}
        {totalTakeawayCount > 0 && (
          <div className="mt-8 rounded-2xl border border-sage/30 bg-sage-light px-5 py-4">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage text-cream">
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-espresso">
                    {totalTakeawayCount} item{totalTakeawayCount > 1 ? 's' : ''} in your takeaway enquiry
                    (Est. ₹{totalTakeawayAmount.toLocaleString('en-IN')})
                  </p>
                  <p className="text-xs text-espresso/75">
                    Your selection will be pre-filled in WhatsApp for instant pickup confirmation.
                  </p>
                </div>
              </div>

              <div className="flex w-full items-center gap-3 sm:w-auto">
                <button
                  type="button"
                  onClick={() => setTakeawayQuantities({})}
                  className="rounded-full px-3 py-2 text-xs font-semibold text-espresso/75 transition-colors hover:text-espresso"
                >
                  Clear
                </button>
                <a
                  href={takeawayHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-sage px-5 py-2.5 text-xs font-semibold text-cream shadow-sm transition-colors hover:bg-espresso sm:flex-initial sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Takeaway Order</span>
                </a>
              </div>
            </div>

            {/* Selected Items Breakdown (stays visible across tabs and Pure Veg toggle) */}
            <div className="mt-3 flex flex-wrap gap-2 border-t border-sage/20 pt-3">
              {selectedTakeawayItems.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-espresso/12 bg-white/90 px-3 py-1 text-xs font-medium text-espresso"
                >
                  <DietaryMark isVeg={item.isVeg} />
                  <span>
                    {item.quantity}× {item.name}
                  </span>
                  <span className="text-espresso/70">
                    (₹{(item.price * item.quantity).toLocaleString('en-IN')})
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, -item.quantity)}
                    aria-label={`Remove ${item.name} from takeaway`}
                    className="ml-0.5 rounded-full p-0.5 text-espresso/60 transition-colors hover:bg-terracotta/15 hover:text-terracotta"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
