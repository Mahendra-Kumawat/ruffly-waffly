// Every string, price and photo the site shows lives here. The Worker imports
// the menu and promo codes from this file too, so prices are checked on the
// server against the same numbers the page shows.

export const SITE = {
  name: 'Waffly',
  tagline: 'Golden waffles and fluffy pancakes, made fresh and delivered warm.',
  phone: '+1 (415) 555-0186',
  phoneHref: 'tel:+14155550186',
  email: 'hello@waffly.example',
  address: '48 Hayes Street, San Francisco, CA 94102',
  hours: [
    { days: 'Monday to Thursday', time: '08:00 to 20:00' },
    { days: 'Friday and Saturday', time: '08:00 to 22:00' },
    { days: 'Sunday', time: '09:00 to 19:00' },
  ],
  currency: 'USD',
  deliveryFee: 2.99,
  freeDeliveryOver: 30,
  serviceFeeRate: 0.05,
  taxRate: 0.0863,
  deliveryMinutes: [20, 30] as const,
  pickupMinutes: [10, 15] as const,
}

// ---------------------------------------------------------------------------
// Photos. Every dish, card and hero picks its image by key from here. The
// cut-outs are transparent WebP in public/images/photos/. To use your own
// photography, point `src` at a file in public/images/ or any URL and update
// `alt`. Cut-outs on a transparent background fit the layout best.

const photo = (name: string, alt: string) => ({ src: `/images/photos/${name}.webp`, alt })

export const PHOTOS = {
  waffleStack: photo('waffle-stack', 'Stack of golden Belgian waffles with cream, strawberries and blueberries'),
  waffleBoard: photo('waffle-board', 'Pile of Belgian waffles, bubble waffles and pancakes with berries'),
  classicWaffle: photo('classic-waffle', 'Classic Belgian waffle with melted butter and maple syrup'),
  strawberryWaffle: photo('strawberry-waffle', 'Waffle with whipped cream, strawberry compote and fresh strawberries'),
  chocolateWaffle: photo('chocolate-waffle', 'Chocolate waffle with vanilla ice cream and chocolate sauce'),
  redVelvetWaffle: photo('red-velvet-waffle', 'Red velvet waffle with cream cheese drizzle'),
  cinnamonWaffle: photo('cinnamon-waffle', 'Cinnamon sugar waffle quarters with chocolate dip'),
  coneSundae: photo('bubble-sundae', 'Waffle cone filled with ice cream scoops, berries and sauce'),
  biscoffCone: photo('bubble-cone', 'Biscoff waffle cone with soft serve and a biscuit'),
  pancakeStack: photo('pancake-stack', 'Tall stack of buttermilk pancakes with butter and maple syrup'),
  blueberryPancakes: photo('blueberry-pancakes', 'Pancake stack with blueberry compote, blueberries and cream'),
  bananaPancakes: photo('banana-pancakes', 'Pancakes with banana slices, caramel sauce and walnuts'),
  miniPancakes: photo('mini-pancakes', 'Cup of mini pancakes with chocolate drizzle'),
  miniMapleClassic: photo('mini-maple-classic', 'Cup of mini pancakes with maple syrup, butter and toasted pecans'),
  miniNutellaLuxe: photo('mini-nutella-luxe', 'Cup of mini pancakes with Nutella, cream and a hazelnut'),
  miniMangoBliss: photo('mini-mango-bliss', 'Cup of mini pancakes topped with fresh mango cubes and mango coulis'),
  miniOreoDream: photo('mini-oreo-dream', 'Cup of mini pancakes with cookies-and-cream sauce, Oreo crumb and cream'),
  miniRedVelvetRoyale: photo('mini-red-velvet-royale', 'Cup of red velvet mini pancakes with cream cheese drizzle'),
  miniRoyalPancake: photo('mini-royal-pancake', 'Signature mini pancake stack with berries, cream, caramel and a chocolate crown'),
  miniAlmondPraline: photo('mini-almond-praline', 'Cup of mini pancakes with almond praline, caramel and toasted almonds'),
  chickenWaffles: photo('chicken-waffles', 'Crispy fried chicken on a Belgian waffle with maple syrup'),
  baconWaffle: photo('bacon-waffle', 'Belgian waffle topped with crispy bacon and maple syrup'),
  caramelShake: photo('caramel-shake', 'Salted caramel milkshake with whipped cream'),
  mapleLatte: photo('maple-latte', 'Iced maple latte with milk and a cream swirl'),
} as const

export type PhotoKey = keyof typeof PHOTOS

export const AVATARS = [1, 2, 3, 4, 5, 6].map((n) => `/images/people/avatar-${n}.svg`)

// ---------------------------------------------------------------------------
// Menu

export type CategoryId = 'belgian' | 'pancakes' | 'mini' | 'cones' | 'savory' | 'treats' | 'drinks'

export interface Category {
  id: CategoryId
  name: string
  photo: PhotoKey
}

export const CATEGORIES: Category[] = [
  { id: 'belgian', name: 'Belgian Waffles', photo: 'classicWaffle' },
  { id: 'pancakes', name: 'Pancake Stacks', photo: 'pancakeStack' },
  { id: 'mini', name: 'Mini Pancakes', photo: 'miniRoyalPancake' },
  { id: 'cones', name: 'Waffle Cones', photo: 'biscoffCone' },
  { id: 'savory', name: 'Savory Waffles', photo: 'chickenWaffles' },
  { id: 'treats', name: 'Sweet Treats', photo: 'chocolateWaffle' },
  { id: 'drinks', name: 'Shakes & Drinks', photo: 'caramelShake' },
]

export type DietTag = 'vegetarian' | 'vegan' | 'spicy' | 'gluten-free'
export const DIET_LABELS: Record<DietTag, string> = {
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  spicy: 'Spicy',
  'gluten-free': 'Gluten free',
}

export interface Option {
  id: string
  label: string
  price: number // added to the base price
}

export interface Dish {
  slug: string
  name: string
  category: CategoryId
  photo: PhotoKey
  price: number
  compareAt?: number
  rating: number
  reviews: number
  minutes: number
  calories: number
  description: string
  diet: DietTag[]
  popular?: boolean
  sizes?: Option[]
  extras?: Option[]
}

const stackSizes: Option[] = [
  { id: 'single', label: 'Single', price: 0 },
  { id: 'double', label: 'Double stack', price: 4 },
]
const pancakeSizes: Option[] = [
  { id: 'three', label: '3 pancakes', price: 0 },
  { id: 'five', label: '5 pancakes', price: 3.5 },
]
const cupSizes: Option[] = [
  { id: 'regular', label: 'Regular', price: 0 },
  { id: 'large', label: 'Large', price: 1.5 },
]
const waffleToppings: Option[] = [
  { id: 'cream', label: 'Whipped cream', price: 0.75 },
  { id: 'strawberries', label: 'Fresh strawberries', price: 1.5 },
  { id: 'chocolate', label: 'Hot chocolate sauce', price: 1 },
  { id: 'ice-cream', label: 'Vanilla ice cream', price: 2 },
  { id: 'caramel', label: 'Salted caramel', price: 1 },
]
const pancakeToppings: Option[] = [
  { id: 'cream', label: 'Whipped cream', price: 0.75 },
  { id: 'blueberries', label: 'Blueberry compote', price: 1.5 },
  { id: 'bacon', label: 'Crispy bacon', price: 2 },
  { id: 'ice-cream', label: 'Vanilla ice cream', price: 2 },
  { id: 'maple', label: 'Extra maple syrup', price: 0.5 },
]

const miniSizes: Option[] = [
  { id: 'cup', label: 'Cup (12)', price: 0 },
  { id: 'bucket', label: 'Bucket (24)', price: 4.5 },
]
const miniToppings: Option[] = [
  { id: 'chocolate', label: 'Chocolate sauce', price: 0.75 },
  { id: 'biscoff', label: 'Biscoff drizzle', price: 1 },
  { id: 'strawberries', label: 'Fresh strawberries', price: 1.5 },
  { id: 'ice-cream', label: 'Vanilla ice cream', price: 2 },
]

export const MENU: Dish[] = [
  {
    slug: 'classic-belgian-waffle',
    name: 'Classic Belgian Waffle',
    category: 'belgian',
    photo: 'classicWaffle',
    price: 8.5,
    rating: 4.8,
    reviews: 982,
    minutes: 10,
    calories: 520,
    description: 'A deep-pocketed Belgian waffle with a crisp golden crust and a light, airy centre, finished with butter and warm maple syrup.',
    diet: ['vegetarian'],
    popular: true,
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: 'strawberry-cream-waffle',
    name: 'Strawberry Cream Waffle',
    category: 'belgian',
    photo: 'strawberryWaffle',
    price: 10.95,
    rating: 4.9,
    reviews: 721,
    minutes: 12,
    calories: 610,
    description: 'Our classic waffle piled with vanilla whipped cream, slow-cooked strawberry compote and fresh strawberries.',
    diet: ['vegetarian'],
    popular: true,
    sizes: stackSizes,
    extras: waffleToppings.filter((e) => e.id !== 'strawberries'),
  },
  {
    slug: 'red-velvet-waffle',
    name: 'Red Velvet Waffle',
    category: 'belgian',
    photo: 'redVelvetWaffle',
    price: 11.5,
    rating: 4.7,
    reviews: 388,
    minutes: 12,
    calories: 640,
    description: 'Cocoa-rich red velvet batter baked crisp, then zigzagged with tangy cream cheese drizzle and finished with velvet crumb.',
    diet: ['vegetarian'],
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: 'buttermilk-pancake-stack',
    name: 'Buttermilk Pancake Stack',
    category: 'pancakes',
    photo: 'pancakeStack',
    price: 8.95,
    rating: 4.8,
    reviews: 1104,
    minutes: 10,
    calories: 560,
    description: 'Thick, cloud-soft pancakes made with real buttermilk, served with a pat of butter and a jug of warm maple syrup.',
    diet: ['vegetarian'],
    popular: true,
    sizes: pancakeSizes,
    extras: pancakeToppings,
  },
  {
    slug: 'blueberry-pancake-stack',
    name: 'Blueberry Pancake Stack',
    category: 'pancakes',
    photo: 'blueberryPancakes',
    price: 10.5,
    rating: 4.7,
    reviews: 512,
    minutes: 12,
    calories: 590,
    description: 'Pancakes studded with blueberries and topped with glossy compote, fresh berries and a swirl of cream.',
    diet: ['vegetarian'],
    sizes: pancakeSizes,
    extras: pancakeToppings.filter((e) => e.id !== 'blueberries'),
  },
  {
    slug: 'banana-caramel-pancakes',
    name: 'Banana Caramel Pancakes',
    category: 'pancakes',
    photo: 'bananaPancakes',
    price: 10.95,
    rating: 4.7,
    reviews: 466,
    minutes: 12,
    calories: 620,
    description: 'A stack of buttermilk pancakes with caramelised banana, thick salted caramel sauce and toasted walnuts.',
    diet: ['vegetarian'],
    sizes: pancakeSizes,
    extras: pancakeToppings,
  },
  // --- Mini pancakes: the MH house line -------------------------------------
  {
    slug: 'mh-maple-classic',
    name: 'MH Maple Classic',
    category: 'mini',
    photo: 'miniMapleClassic',
    price: 6.95,
    rating: 4.8,
    reviews: 764,
    minutes: 8,
    calories: 430,
    description: 'The one that started it all. Petite pancakes baked to order, brushed with warm maple syrup and finished with cultured butter and toasted pecans.',
    diet: ['vegetarian'],
    popular: true,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: 'mh-nutella-luxe',
    name: 'MH Nutella Luxe',
    category: 'mini',
    photo: 'miniNutellaLuxe',
    price: 8.5,
    rating: 4.9,
    reviews: 921,
    minutes: 8,
    calories: 520,
    description: 'A cup of golden mini pancakes under a blanket of warm Nutella, whipped cream, chocolate shavings and a whole roasted hazelnut.',
    diet: ['vegetarian'],
    popular: true,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: 'mh-mango-bliss',
    name: 'MH Mango Bliss',
    category: 'mini',
    photo: 'miniMangoBliss',
    price: 8.95,
    rating: 4.7,
    reviews: 438,
    minutes: 9,
    calories: 480,
    description: 'Mini pancakes layered with ripe alphonso mango, a pour of mango coulis and vanilla cream, finished with fresh mint.',
    diet: ['vegetarian'],
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: 'mh-oreo-dream',
    name: 'MH Oreo Dream',
    category: 'mini',
    photo: 'miniOreoDream',
    price: 7.95,
    rating: 4.8,
    reviews: 651,
    minutes: 8,
    calories: 510,
    description: 'Mini pancakes drenched in cookies-and-cream sauce, crushed chocolate cookie crumb, whipped cream and a whole cookie on top.',
    diet: ['vegetarian'],
    popular: true,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: 'mh-red-velvet-royale',
    name: 'MH Red Velvet Royale',
    category: 'mini',
    photo: 'miniRedVelvetRoyale',
    price: 9.25,
    rating: 4.8,
    reviews: 389,
    minutes: 10,
    calories: 540,
    description: 'Cocoa red velvet mini pancakes, still warm from the pan, zigzagged with tangy cream cheese frosting and finished with velvet crumb.',
    diet: ['vegetarian'],
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: 'mh-royal-pancake',
    name: 'MH Royal Pancake',
    category: 'mini',
    photo: 'miniRoyalPancake',
    price: 12.5,
    compareAt: 14.5,
    rating: 5,
    reviews: 1208,
    minutes: 12,
    calories: 610,
    description: 'Our signature. Mini pancakes layered with vanilla cream, salted caramel, strawberries and blueberries, crowned with chocolate and a flake of edible gold.',
    diet: ['vegetarian'],
    popular: true,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: 'mh-almond-praline',
    name: 'MH Almond Praline',
    category: 'mini',
    photo: 'miniAlmondPraline',
    price: 9.5,
    rating: 4.9,
    reviews: 356,
    minutes: 9,
    calories: 500,
    description: 'Mini pancakes with shards of almond praline, salted caramel and toasted flaked almonds, dusted with icing sugar.',
    diet: ['vegetarian'],
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: 'waffle-cone-sundae',
    name: 'Waffle Cone Sundae',
    category: 'cones',
    photo: 'coneSundae',
    price: 9.95,
    rating: 4.8,
    reviews: 643,
    minutes: 8,
    calories: 480,
    description: 'A crisp waffle cone loaded with scoops of vanilla and strawberry ice cream, berries, cream and chocolate sauce.',
    diet: ['vegetarian'],
    popular: true,
    extras: [
      { id: 'extra-scoop', label: 'Extra scoop', price: 2 },
      { id: 'biscoff', label: 'Biscoff drizzle', price: 1 },
      { id: 'nuts', label: 'Toasted hazelnuts', price: 1 },
    ],
  },
  {
    slug: 'biscoff-cookie-cone',
    name: 'Biscoff Cookie Cone',
    category: 'cones',
    photo: 'biscoffCone',
    price: 7.5,
    rating: 4.6,
    reviews: 402,
    minutes: 6,
    calories: 420,
    description: 'A fresh waffle cone filled with vanilla soft serve and drizzled with melted Biscoff biscuit spread.',
    diet: ['vegetarian'],
    extras: [
      { id: 'extra-scoop', label: 'Extra scoop', price: 2 },
      { id: 'chocolate', label: 'Chocolate sauce', price: 0.75 },
    ],
  },
  {
    slug: 'chicken-and-waffles',
    name: 'Chicken & Waffles',
    category: 'savory',
    photo: 'chickenWaffles',
    price: 13.5,
    rating: 4.9,
    reviews: 820,
    minutes: 18,
    calories: 780,
    description: 'Buttermilk fried chicken thighs on a Belgian waffle with maple syrup, a dusting of chive and a hit of hot honey.',
    diet: ['spicy'],
    popular: true,
    sizes: [
      { id: 'two', label: '2 pieces', price: 0 },
      { id: 'three', label: '3 pieces', price: 3.5 },
    ],
    extras: [
      { id: 'honey', label: 'Hot honey', price: 0.75 },
      { id: 'gravy', label: 'Peppered gravy', price: 1.25 },
      { id: 'slaw', label: 'Buttermilk slaw', price: 1.5 },
    ],
  },
  {
    slug: 'bacon-maple-waffle',
    name: 'Bacon & Maple Waffle',
    category: 'savory',
    photo: 'baconWaffle',
    price: 11.95,
    rating: 4.7,
    reviews: 390,
    minutes: 12,
    calories: 690,
    description: 'A crisp Belgian waffle with three strips of smoked bacon and a generous pour of maple syrup.',
    diet: [],
    extras: [
      { id: 'egg', label: 'Fried egg', price: 1.5 },
      { id: 'cheese', label: 'Melted cheddar', price: 1 },
      { id: 'maple', label: 'Extra maple syrup', price: 0.5 },
    ],
  },
  {
    slug: 'triple-chocolate-waffle',
    name: 'Triple Chocolate Waffle',
    category: 'treats',
    photo: 'chocolateWaffle',
    price: 10.5,
    rating: 4.8,
    reviews: 689,
    minutes: 12,
    calories: 620,
    description: 'Cocoa waffle with a scoop of vanilla ice cream, hot chocolate sauce and dark chocolate shavings.',
    diet: ['vegetarian'],
    popular: true,
    sizes: stackSizes,
    extras: waffleToppings.filter((e) => e.id !== 'chocolate'),
  },
  {
    slug: 'cinnamon-sugar-waffle',
    name: 'Cinnamon Sugar Waffle',
    category: 'treats',
    photo: 'cinnamonWaffle',
    price: 7.95,
    rating: 4.5,
    reviews: 341,
    minutes: 10,
    calories: 470,
    description: 'Waffle quarters tossed in cinnamon sugar while still hot, served with a pot of melted chocolate for dipping.',
    diet: ['vegetarian'],
    sizes: stackSizes,
    extras: [
      { id: 'caramel', label: 'Salted caramel dip', price: 1 },
      { id: 'cream', label: 'Whipped cream', price: 0.75 },
    ],
  },
  {
    slug: 'salted-caramel-shake',
    name: 'Salted Caramel Shake',
    category: 'drinks',
    photo: 'caramelShake',
    price: 5.5,
    rating: 4.7,
    reviews: 298,
    minutes: 5,
    calories: 480,
    description: 'Thick salted caramel milkshake topped with whipped cream, caramel drizzle and a chocolate shard.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
  {
    slug: 'maple-iced-latte',
    name: 'Maple Iced Latte',
    category: 'drinks',
    photo: 'mapleLatte',
    price: 4.95,
    rating: 4.5,
    reviews: 214,
    minutes: 5,
    calories: 180,
    description: 'Double espresso shaken with maple syrup and milk over ice, finished with a light dusting of cinnamon.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
]

export const bySlug = (slug: string) => MENU.find((d) => d.slug === slug)
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

// ---------------------------------------------------------------------------
// Home page

export const HERO = {
  titleAccent: 'Golden',
  title: 'Waffles & Pancakes',
  body: 'Waffles pressed to order and pancakes flipped to order, then sent out with the toppings you actually want. Breakfast, brunch or a late-night stack, it reaches you warm.',
  cta: 'Order now',
  quote: 'The crispest waffles I have had delivered. Still warm, and the strawberries were perfect.',
  customers: '1,200+ happy brunch fans',
  rating: 4.9,
}

export const PROMOS = {
  fresh: { eyebrow: 'Fresh from the iron', title: 'Warm waffles, any hour', upTo: 40, cta: 'Order now', to: '/menu?category=belgian' },
  pancakes: { eyebrow: 'Stacked high', title: 'Fluffy pancake stacks', upTo: 50, cta: 'Order now', to: '/menu?category=pancakes' },
  waffles: { title: 'Golden waffle stacks', upTo: 30, ribbons: ['Limited time offer', 'Special discount'], cta: 'Order now', to: '/menu?category=belgian' },
}

export const TOP_PICKS = [
  'classic-belgian-waffle',
  'buttermilk-pancake-stack',
  'chicken-and-waffles',
  'waffle-cone-sundae',
  'strawberry-cream-waffle',
  'triple-chocolate-waffle',
]

export const CATEGORY_BAND = {
  title: 'Explore the brunch menu by category',
  body: 'Waffles, pancakes and everything stacked in between. Pick a craving and we will have it at your door while it is still warm.',
  cta: 'View all categories',
}

export interface Deal {
  slug: string
  off: number // percent off the dish's base price
  /** Each deal restarts on this cycle, so the demo always has a live timer. */
  cycleHours: number
}

export const FLASH_DEALS: Deal[] = [
  { slug: 'strawberry-cream-waffle', off: 45, cycleHours: 2 },
  { slug: 'blueberry-pancake-stack', off: 40, cycleHours: 3 },
  { slug: 'chicken-and-waffles', off: 50, cycleHours: 1 },
  { slug: 'waffle-cone-sundae', off: 30, cycleHours: 5 },
  { slug: 'mh-royal-pancake', off: 35, cycleHours: 3 },
]

export const STEPS = [
  { title: 'Pick your stack', body: 'Waffles or pancakes, sweet or savory, with every topping listed and priced up front.' },
  { title: 'Checkout in seconds', body: 'Delivery or pickup, a time that suits you, and a promo code if you have one.' },
  { title: 'Track it to your door', body: 'Follow your order from the waffle iron to the rider and on to your doorstep.' },
]

export const STATS = [
  { value: '22 min', label: 'average delivery' },
  { value: '4.9', label: 'average rating' },
  { value: '1,200+', label: 'orders a week' },
  { value: '21', label: 'waffle and pancake dishes' },
]

// ---------------------------------------------------------------------------
// Offers and promo codes (the Worker validates these)

export interface PromoCode {
  code: string
  kind: 'percent' | 'flat' | 'delivery'
  value: number
  minSubtotal: number
  title: string
  detail: string
}

export const PROMO_CODES: PromoCode[] = [
  { code: 'FIRSTSTACK', kind: 'percent', value: 20, minSubtotal: 15, title: '20% off your first stack', detail: 'On orders over $15.' },
  { code: 'FREESHIP', kind: 'delivery', value: 0, minSubtotal: 20, title: 'Free delivery', detail: 'On orders over $20, any day.' },
  { code: 'BRUNCH10', kind: 'flat', value: 10, minSubtotal: 50, title: '$10 off a brunch table', detail: 'On orders over $50. Perfect for the whole family.' },
]

export const findPromo = (code: string) => PROMO_CODES.find((p) => p.code === code.trim().toUpperCase())

// ---------------------------------------------------------------------------
// Reviews

export interface Review {
  name: string
  avatar: number
  rating: number
  date: string
  dish: string
  body: string
}

export const REVIEWS: Review[] = [
  { name: 'Priya S.', avatar: 0, rating: 5, date: '2026-11-02', dish: 'classic-belgian-waffle', body: 'Crisp on the outside and still soft in the middle after the ride over. The double stack is dangerous. Already ordered again.' },
  { name: 'Marcus T.', avatar: 1, rating: 5, date: '2026-10-29', dish: 'buttermilk-pancake-stack', body: 'Proper fluffy pancakes, not the flat ones you get everywhere else. My kids now ask for Waffly every Sunday.' },
  { name: 'Lena K.', avatar: 2, rating: 4, date: '2026-10-24', dish: 'blueberry-pancake-stack', body: 'The compote is properly tart instead of syrup-sweet. Generous portion, and the cream arrives on the side so nothing goes soggy.' },
  { name: 'Diego R.', avatar: 3, rating: 5, date: '2026-10-21', dish: 'chicken-and-waffles', body: 'Crispy chicken, real maple syrup and that hot honey. Best savory waffle in the city, no contest.' },
  { name: 'Hannah W.', avatar: 4, rating: 5, date: '2026-10-17', dish: 'triple-chocolate-waffle', body: 'Ordered one to share. Did not share. The cocoa waffle is rich without being heavy and the ice cream survived the trip.' },
  { name: 'Sam O.', avatar: 5, rating: 4, date: '2026-10-12', dish: 'waffle-cone-sundae', body: 'The cone stayed crisp all the way home, which I did not expect. Strawberry scoop is the one to get.' },
]

// ---------------------------------------------------------------------------
// About

export const ABOUT = {
  title: 'Golden waffles, without the shortcuts',
  lead: 'Waffly started with one cast-iron waffle iron, a market stall and a queue down the block. We still mix every batter fresh each morning and pour it to order.',
  body: [
    'A waffle is only as good as the batter it came from. Ours rests overnight, so the crumb stays light and the pockets hold the syrup instead of letting it run off.',
    'Pancakes are cooked on a flat top in small batches, timed so they leave the pass while still steaming. Packaging is compostable and every order is sealed at the pass.',
  ],
  values: [
    { title: 'Batter made daily', body: 'Fresh buttermilk, real butter and vanilla, mixed in house every morning.' },
    { title: 'Warm on arrival', body: 'Vented waffle boxes and a 5 km delivery radius keep every stack crisp.' },
    { title: 'Fair to riders', body: 'Hourly pay, sick pay and e-bikes for every rider on the team.' },
  ],
  contactTopics: ['An order I placed', 'Catering and large orders', 'Partnerships', 'Something else'],
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/menu', label: 'Menu & flavors' },
  { to: '/offers', label: 'Offers' },
  { to: '/reviews', label: 'Reviews' },
]

export const FOOTER = {
  blurb: 'Golden waffles and fluffy pancakes, made fresh in San Francisco and delivered warm in about 25 minutes, or ready to collect.',
  columns: [
    { title: 'Order', links: [{ to: '/menu', label: 'Full menu' }, { to: '/offers', label: 'Offers and codes' }, { to: '/orders', label: 'Track an order' }] },
    { title: 'Waffly', links: [{ to: '/about', label: 'About us' }, { to: '/reviews', label: 'Reviews' }, { to: '/about#contact', label: 'Contact' }] },
    { title: 'Build', links: [{ to: '/styleguide', label: 'Style guide' }] },
  ],
  newsletter: { title: 'Deals in your inbox', body: 'One email a week with new stacks and the best codes. Unsubscribe any time.' },
}
