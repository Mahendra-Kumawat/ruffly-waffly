import { useSearchParams } from "react-router";

import { PageHeader } from "../components/Layout";
import { cx, useDocumentTitle } from "../lib/hooks";
import { PRODUCTS } from "../products";

type Product = { name: string; image: string; price: number };

const SECTIONS: {
  id: string;
  title: string;
  description: string;
  items: readonly Product[];
}[] = [
  {
    id: "classic",
    title: "Classic base",
    description:
      "Golden Belgian-style waffles folded around rich fillings, from smooth Nutella to crunchy Lotus Biscoff.",
    items: PRODUCTS.classicBase,
  },
  {
    id: "chocolate",
    title: "Chocolate base",
    description:
      "Dark cocoa waffles for chocolate lovers, layered with milk, dark and white chocolate, nuts and more.",
    items: PRODUCTS.chocolateBase,
  },
  {
    id: "red-velvet",
    title: "Red velvet base",
    description: "A soft red velvet waffle sandwiched with cream.",
    items: PRODUCTS.redValvetBase,
  },
];

const COMING_SOON_CATEGORIES = [
  { id: "cheesecakes", title: "Cheesecakes" },
];
const CATEGORY_OPTIONS = [
  { id: "all", title: "All" },
  { id: "waffles", title: "Waffles" },
  { id: "pancakes", title: "Pancakes" },
  { id: "shakes", title: "Shakes" },
  ...COMING_SOON_CATEGORIES,
];
const CATEGORY_IMAGES: Record<string, { src: string; alt: string; width: number; height: number }> = {
  waffles: { src: "/category/waffle_category.webp", alt: "Waffle category", width: 536, height: 536 },
  pancakes: { src: "/category/pancake_category.webp", alt: "Pancake category", width: 2600, height: 2600 },
  shakes: {
    src: "/shakes/straberry_shake.webp",
    alt: "Strawberry thick shake",
    width: 736,
    height: 736,
  },
  cheesecakes: {
    src: "/category/chesecake_category.webp",
    alt: "Cheesecake category",
    width: 4096,
    height: 4096,
  },
};

function ProductCard({ product }: { product: Product }) {
  return (
    <li className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] bg-white shadow-[var(--shadow-card)] ring-1 ring-line transition hover:shadow-[var(--shadow-float)]">
      <div className="aspect-[4/3] overflow-hidden bg-card p-1">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105 rounded-md"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <h3 className="text-lg leading-snug font-semibold text-ink">
          {product.name}
        </h3>
        <p className="text-base font-medium text-rose">₹{product.price}</p>
      </div>
    </li>
  );
}

export function MenuPage() {
  useDocumentTitle("Menu");
  const [params, setParams] = useSearchParams();
  const matchedCategory = CATEGORY_OPTIONS.find(
    (category) => category.id === params.get("category"),
  );
  const selectedCategory = matchedCategory?.id ?? "all";
  const categoryImage =
    CATEGORY_IMAGES[selectedCategory] ?? CATEGORY_IMAGES.waffles;
  const selectedCategoryTitle = matchedCategory?.title ?? "Waffles";

  const selectCategory = (
    categoryId: (typeof CATEGORY_OPTIONS)[number]["id"],
  ) => {
    const next = new URLSearchParams(params);
    if (categoryId === "all") next.delete("category");
    else next.set("category", categoryId);
    setParams(next)
  };

  return (
    <>
      <PageHeader
        title={
          <>
            <span className="block text-center lg:text-left">
              Our <span className="text-candy">Menu</span>
            </span>
          </>
        }
        body={
          <>
            <span className="block text-lg font-semibold text-white text-center lg:text-left">
              A Little Something for Every Sweet Craving.
            </span>
            <span className="mt-3 block text-center lg:text-left">
              From golden waffle sandwiches to fluffy pancake favourites,
              explore a collection of delicious treats made fresh to order.
              Discover rich chocolate flavours, delightful toppings and sweet
              combinations crafted to make every bite special.
            </span>
            <span className="mt-3 block text-center lg:text-left">
              Whether you're in the mood for a little indulgence or looking for
              your new favourite dessert, there's a sweet story waiting for you.
            </span>
            <strong className="mt-4 block text-white text-center lg:text-left">
              Made fresh. Served warm. Always delicious.
            </strong>
          </>
        }
        bodyClassName="mx-auto text-center lg:mx-0 lg:text-left"
        media={
          <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/20 bg-white shadow-[var(--shadow-float)]">
            <img
              key={categoryImage.src}
              src={categoryImage.src}
              alt={categoryImage.alt}
              width={categoryImage.width}
              height={categoryImage.height}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="p-5 text-ink">
              <p className="text-[13px] font-semibold tracking-[0.12em] text-rose uppercase">
                Now browsing
              </p>
              <h2 className="mt-2 text-[24px] font-semibold text-berry">
                {selectedCategoryTitle === "All"
                  ? "Waffles"
                  : selectedCategoryTitle}
              </h2>
            </figcaption>
          </figure>
        }
      >
        <nav
          aria-label="Menu categories"
          className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
        >
          {CATEGORY_OPTIONS.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={selectedCategory === category.id}
              onClick={() => selectCategory(category.id)}
              className={cx(
                "round inline-flex min-h-10 items-center rounded-full border px-5 text-[14px] font-medium transition-colors",
                selectedCategory === category.id
                  ? "border-candy bg-candy font-semibold text-ink hover:bg-candy-2"
                  : "border-white/35 text-white hover:bg-white/10",
              )}
            >
              {category.title}
            </button>
          ))}
        </nav>
      </PageHeader>

      <div className="container-page space-y-16 py-14 lg:py-20">
        {(selectedCategory === "all" || selectedCategory === "waffles") && (
          <section
            id="waffles"
            aria-labelledby="waffles-title"
            className="scroll-mt-24"
          >
            <div className="mb-8 max-w-2xl">
              <h2 id="waffles-title" className="text-3xl font-bold text-berry">
                Waffles
              </h2>
              <p className="mt-2 leading-relaxed text-muted">
                Choose from classic fillings, chocolate favorites, and red
                velvet waffles.
              </p>
            </div>
            <nav
              aria-label="Waffle bases"
              className="mb-8 flex flex-wrap gap-3"
            >
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="round inline-flex min-h-10 items-center rounded-full border border-line bg-white px-5 text-[14px] font-medium text-berry transition-colors hover:bg-blush-soft"
                >
                  {section.title}
                </a>
              ))}
            </nav>
            <div className="space-y-14">
              {SECTIONS.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="menu-section-lazy scroll-mt-24"
                >
                  <div className="mb-6 max-w-2xl">
                    <h3
                      id={`${section.id}-title`}
                      className="text-2xl font-bold text-berry"
                    >
                      {section.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted">
                      {section.description}
                    </p>
                  </div>
                  <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {section.items.map((product) => (
                      <ProductCard key={product.name} product={product} />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>
        )}

        {(selectedCategory === "all" || selectedCategory === "pancakes") && (
          <section
            id="pancakes"
            aria-labelledby="pancakes-title"
            className="menu-section-lazy scroll-mt-24"
          >
            <div className="mb-8 max-w-2xl">
              <h2 id="pancakes-title" className="text-3xl font-bold text-berry">
                Pancakes
              </h2>
              <p className="mt-2 leading-relaxed text-muted">
                Explore our mini pancakes, from fruity favorites to rich
                chocolate and red velvet.
              </p>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.pancakeBase.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </ul>
          </section>
        )}

        {(selectedCategory === "all" || selectedCategory === "shakes") && (
          <section
            id="shakes"
            aria-labelledby="shakes-title"
            className="menu-section-lazy scroll-mt-24"
          >
            <div className="mb-8 max-w-2xl">
              <h2 id="shakes-title" className="text-3xl font-bold text-berry">
                Shakes
              </h2>
              <p className="mt-2 leading-relaxed text-muted">
                Cool, creamy favourites in strawberry, vanilla, KitKat, Lotus
                Biscoff, and Nutella.
              </p>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.shakesBase.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </ul>
          </section>
        )}

        {COMING_SOON_CATEGORIES.filter(
          (category) =>
            selectedCategory === "all" || selectedCategory === category.id,
        ).map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-title`}
            className="scroll-mt-24"
          >
            <h2
              id={`${category.id}-title`}
              className="text-3xl font-bold text-berry"
            >
              {category.title}
            </h2>
            <div className="mt-5 rounded-[var(--radius-md)] border border-line bg-card px-6 py-10 text-center shadow-[var(--shadow-card)]">
              <p className="text-xl font-semibold text-berry">Coming soon</p>
              <p className="mt-2 leading-relaxed text-muted">
                We’re preparing this category. Check back soon.
              </p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
