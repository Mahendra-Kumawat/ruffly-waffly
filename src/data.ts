// Every string, price and photo the site shows lives here. The Worker imports
// the menu and promo codes from this file too, so prices are checked on the
// server against the same numbers the page shows.

export const SITE = {
  name: 'TheSweetStory',
  tagline: 'Golden waffles, fluffy pancakes, creamy cheesecakes and fudgy brownies.',
  address: 'Sector 52, Noida, Uttar Pradesh, India',
  hours: [{ days: 'Every day', time: '5:00 PM – 11:00 PM' }],
  currency: 'USD',
  deliveryFee: 2.99,
  freeDeliveryOver: 30,
  serviceFeeRate: 0.05,
  taxRate: 0.0863,
  deliveryMinutes: [20, 30] as const,
  pickupMinutes: [10, 15] as const,
}

// ---------------------------------------------------------------------------
// Photos. Every dish, card and hero picks its image by key from here. Existing
// cut-outs live in public/images/photos; the newer menu photos live in public/image.

const photo = (name: string, alt: string) => ({ src: `/images/photos/${name}.webp`, alt })
const uploadedPhoto = (name: string, alt: string) => ({ src: `/image/${name}.webp`, alt })

export const PHOTOS = {
  waffleStack: photo('waffle-stack', 'Stack of golden Belgian waffles with cream, strawberries and blueberries'),
  waffleBoard: photo('waffle-board', 'Pile of Belgian waffles, bubble waffles and pancakes with berries'),
  classicWaffle: photo('classic-waffle', 'Classic Belgian waffle with melted butter and maple syrup'),
  strawberryWaffle: photo('strawberry-waffle', 'Waffle with whipped cream, strawberry compote and fresh strawberries'),
  chocolateWaffle: photo('chocolate-waffle', 'Chocolate waffle with vanilla ice cream and chocolate sauce'),
  redVelvetWaffle: uploadedPhoto('red_velvet_waffle', 'Red velvet waffles filled with cream cheese frosting'),
  caramelDrizzledWaffles: uploadedPhoto('caramel_drizzled_waffles', 'Stack of waffles with caramel drizzle on a pink table'),
  darkAndWhiteFantasyWaffle: uploadedPhoto('dark_and_white_fantasy_waffle', 'Dark chocolate waffles layered with white cream'),
  nakedNutellaWaffle: uploadedPhoto('naked_nutella_waffle', 'Waffle filled with Nutella, served with a Nutella jar'),
  biscoffMiniPancakes: uploadedPhoto('biscoff_mini_pancakes', 'Mini pancakes drizzled with Biscoff spread'),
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
  heroMilkshake: uploadedPhoto('milkshake_transparent', 'Transparent milkshake topped with whipped cream'),
  mapleLatte: photo('maple-latte', 'Iced maple latte with milk and a cream swirl'),
} as const

export type PhotoKey = keyof typeof PHOTOS

export const AVATARS = [1, 2, 3, 4, 5, 6].map((n) => `/images/people/avatar-${n}.svg`)

// ---------------------------------------------------------------------------
// Menu

export type CategoryId = 'belgian' | 'mini' | 'cold-coffee' | 'shakes'

export interface Category {
  id: CategoryId
  name: string
  photo: PhotoKey
}

export const CATEGORIES: Category[] = [
  { id: 'belgian', name: 'Belgian Waffles', photo: 'classicWaffle' },
  { id: 'mini', name: 'Mini Pancakes', photo: 'miniRoyalPancake' },
  { id: 'cold-coffee', name: 'Cold Coffee', photo: 'mapleLatte' },
  { id: 'shakes', name: 'Thick Shakes', photo: 'caramelShake' },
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
  calories?: number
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
    slug: 'caramel-drizzled-waffle',
    name: 'Caramel Drizzled Waffle',
    category: 'belgian',
    photo: 'caramelDrizzledWaffles',
    price: 9.5,
    rating: 0,
    reviews: 0,
    minutes: 10,
    description: 'Golden Belgian waffles finished with a generous caramel drizzle and a light dusting of sugar.',
    diet: ['vegetarian'],
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: 'dark-and-white-fantasy-waffle',
    name: 'Dark & White Fantasy Waffle',
    category: 'belgian',
    photo: 'darkAndWhiteFantasyWaffle',
    price: 10.95,
    rating: 0,
    reviews: 0,
    minutes: 12,
    description: 'Rich chocolate waffles layered with smooth white cream for a dark-and-white dessert fantasy.',
    diet: ['vegetarian'],
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: 'naked-nutella-waffle',
    name: 'Naked Nutella Waffle',
    category: 'belgian',
    photo: 'nakedNutellaWaffle',
    price: 10.5,
    rating: 0,
    reviews: 0,
    minutes: 10,
    description: 'A warm waffle filled with smooth Nutella and finished simply with a dusting of sugar.',
    diet: ['vegetarian'],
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
  // --- Mini pancakes: the MH house line -------------------------------------
  {
    slug: 'biscoff-mini-pancakes',
    name: 'Biscoff Mini Pancakes',
    category: 'mini',
    photo: 'biscoffMiniPancakes',
    price: 8.95,
    rating: 0,
    reviews: 0,
    minutes: 8,
    description: 'Soft mini pancakes drizzled with Biscoff spread and finished with a little biscuit crumble.',
    diet: ['vegetarian'],
    sizes: miniSizes,
    extras: miniToppings,
  },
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
    slug: 'salted-caramel-shake',
    name: 'Salted Caramel Shake',
    category: 'shakes',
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
    slug: 'chocolate-thick-shake',
    name: 'Chocolate Thick Shake',
    category: 'shakes',
    photo: 'caramelShake',
    price: 5.95,
    rating: 4.8,
    reviews: 342,
    minutes: 5,
    calories: 510,
    description: 'Rich Belgian chocolate blended thick with vanilla ice cream, topped with whipped cream and chocolate curls.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
  {
    slug: 'strawberry-thick-shake',
    name: 'Strawberry Thick Shake',
    category: 'shakes',
    photo: 'caramelShake',
    price: 5.5,
    rating: 4.6,
    reviews: 275,
    minutes: 5,
    calories: 460,
    description: 'Fresh strawberries blended with vanilla ice cream into a thick, creamy shake finished with strawberry drizzle.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
  {
    slug: 'oreo-thick-shake',
    name: 'Oreo Thick Shake',
    category: 'shakes',
    photo: 'caramelShake',
    price: 6.25,
    rating: 4.9,
    reviews: 410,
    minutes: 5,
    calories: 540,
    description: 'Crushed Oreo cookies blended with vanilla ice cream, topped with whipped cream and a whole cookie.',
    diet: ['vegetarian'],
    sizes: cupSizes,
  },
  {
    slug: 'mango-thick-shake',
    name: 'Mango Thick Shake',
    category: 'shakes',
    photo: 'caramelShake',
    price: 5.95,
    rating: 4.7,
    reviews: 318,
    minutes: 5,
    calories: 430,
    description: 'Ripe alphonso mango blended with milk and a scoop of vanilla ice cream, finished with mango coulis.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
  {
    slug: 'maple-iced-latte',
    name: 'Maple Iced Latte',
    category: 'cold-coffee',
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
  {
    slug: 'classic-cold-coffee',
    name: 'Classic Cold Coffee',
    category: 'cold-coffee',
    photo: 'mapleLatte',
    price: 4.5,
    rating: 4.6,
    reviews: 386,
    minutes: 4,
    calories: 160,
    description: 'Chilled double-shot espresso with cold milk and a touch of sugar, served over ice. Simple and refreshing.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
  {
    slug: 'hazelnut-cold-coffee',
    name: 'Hazelnut Cold Coffee',
    category: 'cold-coffee',
    photo: 'mapleLatte',
    price: 5.25,
    rating: 4.7,
    reviews: 263,
    minutes: 5,
    calories: 210,
    description: 'Cold brew coffee infused with roasted hazelnut syrup, blended with milk and served over crushed ice.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
  {
    slug: 'mocha-cold-coffee',
    name: 'Mocha Cold Coffee',
    category: 'cold-coffee',
    photo: 'mapleLatte',
    price: 5.5,
    rating: 4.8,
    reviews: 329,
    minutes: 5,
    calories: 250,
    description: 'Espresso blended with Belgian chocolate and cold milk, topped with whipped cream and cocoa powder.',
    diet: ['vegetarian', 'gluten-free'],
    sizes: cupSizes,
  },
  {
    slug: 'vanilla-cold-coffee',
    name: 'Vanilla Cold Coffee',
    category: 'cold-coffee',
    photo: 'mapleLatte',
    price: 4.95,
    rating: 4.5,
    reviews: 198,
    minutes: 4,
    calories: 190,
    description: 'Smooth cold brew with vanilla bean syrup, milk and ice, finished with a swirl of vanilla cream.',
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
  body: 'Waffles pressed to order and pancakes flipped to order, then topped with the flavors you actually want. Breakfast, brunch or a late-night stack, always served warm.',
  cta: 'Explore menu',
  quote: 'The crispest waffles I have had delivered. Still warm, and the strawberries were perfect.',
  customers: '1,200+ happy brunch fans',
  rating: 4.9,
}

export const PROMOS = {
  fresh: { eyebrow: 'Fresh from the iron', title: 'Warm waffles, any hour', upTo: 40, cta: 'Order now', to: '/menu?category=belgian' },
  pancakes: { eyebrow: 'Stacked high', title: 'Mini pancake cups', upTo: 50, cta: 'Order now', to: '/menu?category=mini' },
  waffles: { title: 'Golden waffle stacks', upTo: 30, ribbons: ['Limited time offer', 'Special discount'], cta: 'Order now', to: '/menu?category=belgian' },
}

export const TOP_PICKS = [
  'classic-belgian-waffle',
  'strawberry-cream-waffle',
  'mh-nutella-luxe',
  'mh-royal-pancake',
  'salted-caramel-shake',
  'mh-maple-classic',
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
  { slug: 'mh-nutella-luxe', off: 40, cycleHours: 3 },
  { slug: 'classic-belgian-waffle', off: 50, cycleHours: 1 },
  { slug: 'salted-caramel-shake', off: 30, cycleHours: 5 },
  { slug: 'mh-royal-pancake', off: 35, cycleHours: 3 },
]

export const STEPS = [
  { title: 'Pick your stack', body: 'Waffles or pancakes, sweet or savory, with every topping listed and priced up front.' },
  { title: 'Checkout in seconds', body: 'Delivery or pickup, a time that suits you, and a promo code if you have one.' },
  { title: 'Track it to your door', body: 'Follow your order from the waffle iron to the rider and on to your doorstep.' },
]

export const STATS = [
  { value: String(MENU.length), label: 'menu favourites' },
  { value: String(CATEGORIES.length), label: 'signature categories' },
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
  { name: 'Marcus T.', avatar: 1, rating: 5, date: '2026-10-29', dish: 'mh-nutella-luxe', body: 'The Nutella is warm and generous, and the hazelnut on top is a nice touch. My kids now ask for TheSweetStory every Sunday.' },
  { name: 'Lena K.', avatar: 2, rating: 4, date: '2026-10-24', dish: 'mh-royal-pancake', body: 'The signature mini pancake stack is worth every penny. Berries, cream, caramel and that chocolate crown — perfection.' },
  { name: 'Diego R.', avatar: 3, rating: 5, date: '2026-10-21', dish: 'strawberry-cream-waffle', body: 'The strawberry compote is properly homemade, not that artificial stuff. Whipped cream arrives on the side so nothing goes soggy.' },
  { name: 'Hannah W.', avatar: 4, rating: 5, date: '2026-10-17', dish: 'red-velvet-waffle', body: 'Red velvet waffle with cream cheese drizzle is the one to get. Rich without being heavy, and the velvet crumb is a great finishing touch.' },
  { name: 'Sam O.', avatar: 5, rating: 4, date: '2026-10-12', dish: 'salted-caramel-shake', body: 'Thick, creamy and the salted caramel hits just right. Arrived cold and perfectly blended. Will order again.' },
]

// ---------------------------------------------------------------------------
// About

export const ABOUT = {
  title: 'Sweet moments, made with care',
  lead: 'TheSweetStory is a dessert spot in Sector 52, Noida, serving Belgian waffles, mini pancakes, thick shakes and chilled coffee.',
  body: [
    'We bring familiar favourites and playful toppings together in a menu made for a little pause in your day. From crisp waffles and soft mini pancakes to creamy shakes and chilled coffee, there is something for every kind of sweet craving.',
    'Whether you are catching up with friends or treating yourself, we want every visit to feel welcoming, relaxed and worth remembering.',
  ],
  values: [
    { title: 'Freshly made favourites', body: 'Our waffles and pancakes are prepared to order and finished with toppings chosen to complement every bite.' },
    { title: 'Flavours to come back to', body: 'Classic favourites sit alongside chocolatey, fruity and caramel-rich combinations, so there is always something to enjoy.' },
    { title: 'A welcoming place to pause', body: 'Visit us in Sector 52 for a relaxed dessert break, a catch-up with friends or a sweet finish to your day.' },
  ],
  contactTopics: ['Menu and ingredients', 'Visiting TheSweetStory', 'Brand collaborations', 'General enquiry'],
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/menu', label: 'Menu & flavors' },
  { to: '/location', label: 'Location' },
  { to: '/reviews', label: 'Reviews' },
]

export const FOOTER = {
  blurb: 'A little sweetness in every story. Explore golden waffles, mini pancakes, thick shakes and chilled coffee.',
  columns: [
    {
      title: 'Explore',
      links: [
        { to: '/menu', label: 'Full menu' },
        { to: '/about', label: 'About us' },
        { to: '/location', label: 'Location & hours' },
        { to: '/reviews', label: 'Reviews' },
      ],
    },
  ],
  newsletter: { title: 'Deals in your inbox', body: 'One email a week with new stacks and seasonal specials. Unsubscribe any time.' },
}
