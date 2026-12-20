/**
 * Menu categories and items for Kaveri Kitchen & Roastery.
 * Easily customizable for any restaurant, café, or bakery client.
 */
export const menuCategories = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Signature Coffee & Drinks' },
  { id: 'small-plates', label: 'Small Plates' },
  { id: 'mains', label: 'Mains' },
  { id: 'desserts', label: 'Desserts' },
]

export const menuItems = [
  // Signature Coffee & Drinks
  {
    id: 'kaveri-filter-kaapi',
    category: 'coffee',
    name: 'Kaveri Brass-Davarah Filter Kaapi',
    price: 160,
    isVeg: true,
    isChefsSpecial: true,
    note: '85:15 Chikmagalur Peaberry',
    description:
      'Slow-dripped dark roast decoction whisked with frothed farm A2 milk and served steaming in traditional brass.',
  },
  {
    id: 'jaggery-spiced-cortado',
    category: 'coffee',
    name: 'Palm Jaggery & Cardamom Cortado',
    price: 220,
    isVeg: true,
    isChefsSpecial: false,
    note: 'Double Ristretto',
    description:
      'Velvety microfoam over Ratnagiri Estate espresso, lightly sweetened with organic karupatti jaggery and crushed green cardamom.',
  },
  {
    id: 'kokum-espresso-tonic',
    category: 'coffee',
    name: 'Cold-Brewed Kokum & Rosemary Tonic',
    price: 260,
    isVeg: true,
    isChefsSpecial: true,
    note: '18-Hr Cold Steep',
    description:
      'Bright floral cold brew layered over coastal kokum reduction, botanical tonic water, and torched rosemary.',
  },
  {
    id: 'nilgiri-masala-chai',
    category: 'coffee',
    name: 'Nilgiri First-Flush Masala Chai',
    price: 175,
    isVeg: true,
    isChefsSpecial: false,
    note: 'Fresh Ginger & Pepper',
    description:
      'Whole-leaf Coonoor tea simmered with bruised ginger, Tellicherry black pepper, and cinnamon bark.',
  },

  // Small Plates
  {
    id: 'gunpowder-baby-potatoes',
    category: 'small-plates',
    name: 'Wood-Fired Ghee Roast Baby Potatoes',
    price: 340,
    isVeg: true,
    isChefsSpecial: true,
    note: 'Gluten-Free',
    description:
      'Char-blistered baby potatoes tossed in Kundapur Byadgi chilli ghee, curry leaves, and crispy garlic.',
  },
  {
    id: 'avocado-ragi-toast',
    category: 'small-plates',
    name: 'Sourdough & Ragi Tartine with Podina Whip',
    price: 390,
    isVeg: true,
    isChefsSpecial: false,
    note: 'House Sourdough',
    description:
      '24-hour fermented ragi sourdough topped with whipped hung-curd mint labneh, smashed avocado, and toasted sesame.',
  },
  {
    id: 'natti-chicken-cutlets',
    category: 'small-plates',
    name: 'Coorg Pepper Chicken Skewers',
    price: 440,
    isVeg: false,
    isChefsSpecial: true,
    note: 'Wood-Fired',
    description:
      'Free-range chicken morsels marinated in roasted black pepper, shallots, and kachampuli vinegar, finished over embers.',
  },
  {
    id: 'karwari-prawn-toast',
    category: 'small-plates',
    name: 'Karwari Masala Prawn Brioche Toast',
    price: 495,
    isVeg: false,
    isChefsSpecial: false,
    note: 'Coastal Crisp',
    description:
      'House-baked butter brioche layered with spiced sea prawn mousse, curry leaf oil, and pickled shallots.',
  },

  // Mains
  {
    id: 'jackfruit-malabar-bowl',
    category: 'mains',
    name: 'Tender Jackfruit & Coconut Stew with Appam',
    price: 540,
    isVeg: true,
    isChefsSpecial: true,
    note: 'Vegan Friendly',
    description:
      'Slow-braised green jackfruit in fragrant first-press coconut milk, fennel, and ginger, paired with two lacy hoppers.',
  },
  {
    id: 'smoked-paneer-flatbread',
    category: 'mains',
    name: 'Wood-Fired Makhani & Smoked Paneer Flatbread',
    price: 520,
    isVeg: true,
    isChefsSpecial: false,
    note: 'Stone Hearth',
    description:
      'Hand-stretched sourdough crust with slow-cooked San Marzano makhani glaze, char-grilled malai paneer, and pickled onions.',
  },
  {
    id: 'alleppey-fish-curry',
    category: 'mains',
    name: 'Alleppey Raw Mango Fish Curry & Red Matta Rice',
    price: 680,
    isVeg: false,
    isChefsSpecial: true,
    note: 'Daily Catch',
    description:
      'Line-caught seer fish simmered in tangy raw mango, turmeric, and coconut gravy served with Kerala red rice and papadam.',
  },
  {
    id: 'donne-lamb-biryani',
    category: 'mains',
    name: 'Bengaluru Heritage Donne Mutton Pulao',
    price: 720,
    isVeg: false,
    isChefsSpecial: false,
    note: 'Slow Cooked',
    description:
      'Fragrant seeraga samba rice cooked with tender bone-in lamb, fresh coriander-mint paste, and cooling onion raita.',
  },

  // Desserts
  {
    id: 'filter-coffee-tiramisu',
    category: 'desserts',
    name: 'Chikmagalur Filter Coffee Tiramisu',
    price: 360,
    isVeg: true,
    isChefsSpecial: true,
    note: 'Eggless',
    description:
      'House-made savoiardi soaked in bold dark-roast decoction, layered with whipped mascarpone and toasted cocoa nibs.',
  },
  {
    id: 'elaneer-payasam-tart',
    category: 'desserts',
    name: 'Tender Coconut & Roasted Almond Tart',
    price: 340,
    isVeg: true,
    isChefsSpecial: false,
    note: 'Eggless',
    description:
      'Crisp butter pastry shell filled with silky elaneer coconut custard, salted caramel drizzle, and toasted almonds.',
  },
  {
    id: 'dark-chocolate-chilli-ganache',
    category: 'desserts',
    name: 'Idukki 70% Dark Chocolate & Sea Salt Tart',
    price: 380,
    isVeg: true,
    isChefsSpecial: false,
    note: 'Single-Origin Cacao',
    description:
      'Rich South Indian dark chocolate ganache with a hint of espresso and flaky sea salt, served with vanilla bean cream.',
  },
]
