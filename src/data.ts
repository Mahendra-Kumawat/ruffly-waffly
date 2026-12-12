// Shared site and dish data used by the pages and Worker.

export const SITE = {
  name: "TheSweetStory",
  address: "Sector 52, Noida, Uttar Pradesh, India",
  hours: [{ days: "Every day", time: "5:00 PM – 11:00 PM" }],
};

// ---------------------------------------------------------------------------
// Photos. Every dish, card and hero picks its image by key from here.

const photo = (name: string, alt: string, width: number, height: number) => ({
  src: `/images/photos/${name}.webp`,
  alt,
  width,
  height,
});
const customPhoto = (src: string, alt: string, width: number, height: number) => ({
  src,
  alt,
  width,
  height,
});

export const PHOTOS = {
  waffleStack: photo(
    "waffle-stack",
    "Stack of golden Belgian waffles with cream, strawberries and blueberries",
    599,
    871,
  ),
  waffleBoard: photo(
    "waffle-stack",
    "Stack of golden waffles topped with fruit and cream",
    599,
    871,
  ),
  classicWaffle: photo(
    "waffle-stack",
    "Classic Belgian waffle topped with fruit and cream",
    599,
    871,
  ),
  strawberryWaffle: photo(
    "waffle-stack",
    "Waffle topped with fruit and cream",
    599,
    871,
  ),
  redVelvetWaffle: photo(
    "red_velvet_waffle",
    "Red velvet waffles filled with cream cheese frosting",
    736,
    659,
  ),
  caramelDrizzledWaffles: photo(
    "lots_biscoff_waffle",
    "Waffle topped with biscuit spread and caramel drizzle",
    2576,
    1717,
  ),
  darkAndWhiteFantasyWaffle: photo(
    "dark_and_white_fantecy",
    "Dark chocolate waffles layered with white cream",
    2720,
    2080,
  ),
  nakedNutellaWaffle: photo(
    "naked_nutella_waffle",
    "Waffle filled with Nutella",
    1080,
    1080,
  ),
  biscoffMiniPancakes: photo(
    "biscoff_mini_pancakes",
    "Mini pancakes drizzled with Biscoff spread",
    1200,
    900,
  ),
  biscoffCone: photo(
    "lots_biscoff_waffle",
    "Biscoff waffle topped with biscuit spread",
    2576,
    1717,
  ),
  miniPancakes: photo(
    "biscoff_mini_pancakes",
    "Mini pancakes drizzled with Biscoff spread",
    1200,
    900,
  ),
  miniMapleClassic: photo(
    "biscoff_mini_pancakes",
    "Mini pancakes served with syrup",
    1200,
    900,
  ),
  miniNutellaLuxe: photo(
    "naked_nutella_waffle",
    "Waffle filled with Nutella",
    1080,
    1080,
  ),
  miniMangoBliss: photo(
    "biscoff_mini_pancakes",
    "Mini pancakes with toppings",
    1200,
    900,
  ),
  miniOreoDream: photo(
    "biscoff_mini_pancakes",
    "Mini pancakes with toppings",
    1200,
    900,
  ),
  miniRedVelvetRoyale: photo(
    "red_velvet_waffle",
    "Red velvet waffles filled with cream cheese frosting",
    736,
    659,
  ),
  miniRoyalPancake: photo(
    "biscoff_mini_pancakes",
    "Mini pancakes with toppings",
    1200,
    900,
  ),
  miniAlmondPraline: photo(
    "khunafa_waffle",
    "Waffle with pistachio and kunafa",
    2160,
    2576,
  ),
  caramelShake: customPhoto(
    "/image/milkshake_transparent.webp",
    "Milkshake topped with whipped cream",
    1717,
    2576,
  ),
  heroMilkshake: customPhoto(
    "/shakes/straberry_shake.webp",
    "Strawberry thick shake",
    736,
    736,
  ),
  mapleLatte: customPhoto(
    "/image/milkshake_transparent.webp",
    "Milkshake topped with whipped cream",
    1717,
    2576,
  ),
} as const;

export type PhotoKey = keyof typeof PHOTOS;

export const AVATARS = [1, 2, 3, 4, 5, 6].map(
  (n) => `/images/people/avatar-${n}.svg`,
);

// ---------------------------------------------------------------------------
// Menu

export type CategoryId = "belgian" | "mini" | "cold-coffee" | "shakes";

export interface Category {
  id: CategoryId;
  name: string;
  photo: PhotoKey;
}

export const CATEGORIES: Category[] = [
  { id: "belgian", name: "Belgian Waffles", photo: "classicWaffle" },
  { id: "mini", name: "Mini Pancakes", photo: "miniRoyalPancake" },
  { id: "cold-coffee", name: "Cold Coffee", photo: "mapleLatte" },
  { id: "shakes", name: "Thick Shakes", photo: "caramelShake" },
];


export interface Option {
  id: string;
  label: string;
}

export interface Dish {
  slug: string;
  name: string;
  category: CategoryId;
  photo: PhotoKey;
  price: number;
  sizes?: Option[];
  extras?: Option[];
}

const stackSizes: Option[] = [
  { id: "single", label: "Single" },
  { id: "double", label: "Double stack" },
];
const cupSizes: Option[] = [
  { id: "regular", label: "Regular" },
  { id: "large", label: "Large" },
];
const waffleToppings: Option[] = [
  { id: "cream", label: "Whipped cream" },
  { id: "strawberries", label: "Fresh strawberries" },
  { id: "chocolate", label: "Hot chocolate sauce" },
  { id: "ice-cream", label: "Vanilla ice cream" },
  { id: "caramel", label: "Salted caramel" },
];

const miniSizes: Option[] = [
  { id: "cup", label: "Cup (12)" },
  { id: "bucket", label: "Bucket (24)" },
];
const miniToppings: Option[] = [
  { id: "chocolate", label: "Chocolate sauce" },
  { id: "biscoff", label: "Biscoff drizzle" },
  { id: "strawberries", label: "Fresh strawberries" },
  { id: "ice-cream", label: "Vanilla ice cream" },
];

export const MENU: Dish[] = [
  {
    slug: "classic-belgian-waffle",
    name: "Classic Belgian Waffle",
    category: "belgian",
    photo: "classicWaffle",
    price: 8.5,
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: "caramel-drizzled-waffle",
    name: "Caramel Drizzled Waffle",
    category: "belgian",
    photo: "caramelDrizzledWaffles",
    price: 9.5,
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: "dark-and-white-fantasy-waffle",
    name: "Dark & White Fantasy Waffle",
    category: "belgian",
    photo: "darkAndWhiteFantasyWaffle",
    price: 10.95,
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: "naked-nutella-waffle",
    name: "Naked Nutella Waffle",
    category: "belgian",
    photo: "nakedNutellaWaffle",
    price: 10.5,
    sizes: stackSizes,
    extras: waffleToppings,
  },
  {
    slug: "strawberry-cream-waffle",
    name: "Strawberry Cream Waffle",
    category: "belgian",
    photo: "strawberryWaffle",
    price: 10.95,
    sizes: stackSizes,
    extras: waffleToppings.filter((e) => e.id !== "strawberries"),
  },
  {
    slug: "red-velvet-waffle",
    name: "Red Velvet Waffle",
    category: "belgian",
    photo: "redVelvetWaffle",
    price: 11.5,
    sizes: stackSizes,
    extras: waffleToppings,
  },
  // --- Mini pancakes: the MH house line -------------------------------------
  {
    slug: "biscoff-mini-pancakes",
    name: "Biscoff Mini Pancakes",
    category: "mini",
    photo: "biscoffMiniPancakes",
    price: 8.95,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "mh-maple-classic",
    name: "MH Maple Classic",
    category: "mini",
    photo: "miniMapleClassic",
    price: 6.95,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "mh-nutella-luxe",
    name: "MH Nutella Luxe",
    category: "mini",
    photo: "miniNutellaLuxe",
    price: 8.5,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "mh-mango-bliss",
    name: "MH Mango Bliss",
    category: "mini",
    photo: "miniMangoBliss",
    price: 8.95,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "mh-oreo-dream",
    name: "MH Oreo Dream",
    category: "mini",
    photo: "miniOreoDream",
    price: 7.95,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "mh-red-velvet-royale",
    name: "MH Red Velvet Royale",
    category: "mini",
    photo: "miniRedVelvetRoyale",
    price: 9.25,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "mh-royal-pancake",
    name: "MH Royal Pancake",
    category: "mini",
    photo: "miniRoyalPancake",
    price: 12.5,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "mh-almond-praline",
    name: "MH Almond Praline",
    category: "mini",
    photo: "miniAlmondPraline",
    price: 9.5,
    sizes: miniSizes,
    extras: miniToppings,
  },
  {
    slug: "salted-caramel-shake",
    name: "Salted Caramel Shake",
    category: "shakes",
    photo: "caramelShake",
    price: 5.5,
    sizes: cupSizes,
  },
  {
    slug: "chocolate-thick-shake",
    name: "Chocolate Thick Shake",
    category: "shakes",
    photo: "caramelShake",
    price: 5.95,
    sizes: cupSizes,
  },
  {
    slug: "strawberry-thick-shake",
    name: "Strawberry Thick Shake",
    category: "shakes",
    photo: "caramelShake",
    price: 5.5,
    sizes: cupSizes,
  },
  {
    slug: "oreo-thick-shake",
    name: "Oreo Thick Shake",
    category: "shakes",
    photo: "caramelShake",
    price: 6.25,
    sizes: cupSizes,
  },
  {
    slug: "mango-thick-shake",
    name: "Mango Thick Shake",
    category: "shakes",
    photo: "caramelShake",
    price: 5.95,
    sizes: cupSizes,
  },
  {
    slug: "maple-iced-latte",
    name: "Maple Iced Latte",
    category: "cold-coffee",
    photo: "mapleLatte",
    price: 4.95,
    sizes: cupSizes,
  },
  {
    slug: "classic-cold-coffee",
    name: "Classic Cold Coffee",
    category: "cold-coffee",
    photo: "mapleLatte",
    price: 4.5,
    sizes: cupSizes,
  },
  {
    slug: "hazelnut-cold-coffee",
    name: "Hazelnut Cold Coffee",
    category: "cold-coffee",
    photo: "mapleLatte",
    price: 5.25,
    sizes: cupSizes,
  },
  {
    slug: "mocha-cold-coffee",
    name: "Mocha Cold Coffee",
    category: "cold-coffee",
    photo: "mapleLatte",
    price: 5.5,
    sizes: cupSizes,
  },
  {
    slug: "vanilla-cold-coffee",
    name: "Vanilla Cold Coffee",
    category: "cold-coffee",
    photo: "mapleLatte",
    price: 4.95,
    sizes: cupSizes,
  },
];

const MENU_BY_SLUG = new Map(MENU.map((d) => [d.slug, d]));
export const bySlug = (slug: string) => MENU_BY_SLUG.get(slug);

// ---------------------------------------------------------------------------
// Home page

export const HERO = {
  titleAccent: "Golden",
  title: "Waffles & Pancakes",
  body: "Waffles pressed to order and pancakes flipped to order, then topped with the flavors you actually want. Breakfast, brunch or a late-night stack, always served warm.",
  cta: "Explore menu",
  quote:
    "The crispest waffles I have had delivered. Still warm, and the strawberries were perfect.",
  customers: "1,200+ happy brunch fans",
  rating: 4.9,
};

export const STATS = [
  { value: String(MENU.length), label: "menu favourites" },
  { value: String(CATEGORIES.length), label: "signature categories" },
];

// ---------------------------------------------------------------------------
// Reviews

export interface Review {
  name: string;
  avatar: number;
  rating: number;
  date: string;
  dish: string;
  body: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Priya S.",
    avatar: 0,
    rating: 5,
    date: "2026-11-02",
    dish: "classic-belgian-waffle",
    body: "Crisp on the outside and still soft in the middle after the ride over. The double stack is dangerous. Already ordered again.",
  },
  {
    name: "Marcus T.",
    avatar: 1,
    rating: 5,
    date: "2026-10-29",
    dish: "mh-nutella-luxe",
    body: "The Nutella is warm and generous, and the hazelnut on top is a nice touch. My kids now ask for TheSweetStory every Sunday.",
  },
  {
    name: "Lena K.",
    avatar: 2,
    rating: 4,
    date: "2026-10-24",
    dish: "mh-royal-pancake",
    body: "The signature mini pancake stack is worth every penny. Berries, cream, caramel and that chocolate crown — perfection.",
  },
  {
    name: "Diego R.",
    avatar: 3,
    rating: 5,
    date: "2026-10-21",
    dish: "strawberry-cream-waffle",
    body: "The strawberry compote is properly homemade, not that artificial stuff. Whipped cream arrives on the side so nothing goes soggy.",
  },
  {
    name: "Hannah W.",
    avatar: 4,
    rating: 5,
    date: "2026-10-17",
    dish: "red-velvet-waffle",
    body: "Red velvet waffle with cream cheese drizzle is the one to get. Rich without being heavy, and the velvet crumb is a great finishing touch.",
  },
  {
    name: "Sam O.",
    avatar: 5,
    rating: 4,
    date: "2026-10-12",
    dish: "salted-caramel-shake",
    body: "Thick, creamy and the salted caramel hits just right. Arrived cold and perfectly blended. Will order again.",
  },
];

// ---------------------------------------------------------------------------
// About

export const ABOUT = {
  title: "Sweet moments, made with care",
  lead: "TheSweetStory is a dessert spot in Sector 52, Noida, serving Belgian waffles, mini pancakes, thick shakes and chilled coffee.",
  body: [
    "We bring familiar favourites and playful toppings together in a menu made for a little pause in your day. From crisp waffles and soft mini pancakes to creamy shakes and chilled coffee, there is something for every kind of sweet craving.",
    "Whether you are catching up with friends or treating yourself, we want every visit to feel welcoming, relaxed and worth remembering.",
  ],
  values: [
    {
      title: "Freshly made favourites",
      body: "Our waffles and pancakes are prepared to order and finished with toppings chosen to complement every bite.",
    },
    {
      title: "Flavours to come back to",
      body: "Classic favourites sit alongside chocolatey, fruity and caramel-rich combinations, so there is always something to enjoy.",
    },
    {
      title: "A welcoming place to pause",
      body: "Visit us in Sector 52 for a relaxed dessert break, a catch-up with friends or a sweet finish to your day.",
    },
  ],
  contactTopics: [
    "Menu and ingredients",
    "Visiting TheSweetStory",
    "Brand collaborations",
    "General enquiry",
  ],
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/our-story", label: "Our Story" },
  { to: "/menu", label: "Menu & flavors" },
  { to: "/location", label: "Location" },
  { to: "/reviews", label: "Reviews" },
];

export const FOOTER = {
  blurb:
    "A little sweetness in every story. Explore golden waffles, mini pancakes, thick shakes and chilled coffee.",
  columns: [
    {
      title: "Explore",
      links: [
        { to: "/menu", label: "Full menu" },
        { to: "/about", label: "About us" },
        { to: "/our-story", label: "Our Story" },
        { to: "/location", label: "Location & hours" },
        { to: "/reviews", label: "Reviews" },
      ],
    },
  ],
  newsletter: {
    title: "Deals in your inbox",
    body: "One email a week with new stacks and seasonal specials. Unsubscribe any time.",
  },
};
