import { ArrowRight, Star } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router";

import { ButtonLink } from "../components/Button";
import { ReviewCard } from "../components/Cards";
import {
  AvatarStack,
  Photo,
  Reveal,
  SectionHeading,
  Stars,
  Tilt3D,
} from "../components/Display";
import { HERO, REVIEWS } from "../data";
import { cx, useDocumentTitle, useReducedMotion } from "../lib/hooks";

const ease = [0.22, 1, 0.36, 1] as const;
const HERO_TITLE_WORDS = HERO.title.split(" ");
const HERO_TITLE_LINE_1 = HERO_TITLE_WORDS.slice(0, 2).join(" ");
const HERO_TITLE_LINE_2 = HERO_TITLE_WORDS.slice(2).join(" ");
let hasShownWelcomeSplash = false;

const HERO_TREATS = [
  {
    label: "Waffles",
    photo: "waffleStack",
    alt: "Golden waffles topped with fresh berries",
  },
  {
    label: "Mini pancakes",
    photo: "miniRoyalPancake",
    alt: "Mini pancakes topped with berries and cream",
  },
  {
    label: "Thick shakes",
    photo: "heroMilkshake",
    alt: "Strawberry thick shake",
  },
] as const;

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path
        d="M20 2c2 9 6 13 16 15-10 2-14 6-16 16-2-10-6-14-16-16C14 15 18 11 20 2z"
        fill="var(--color-candy)"
        transform="rotate(12 20 20)"
      />
    </svg>
  );
}

/** Scalloped frame (two columns of three lobes) for the hero picture. */
function BlobFrame({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cx("relative", className)}
      style={{ clipPath: "url(#ff-blob)" }}
    >
      <svg width="0" height="0" className="absolute" aria-hidden>
        <clipPath id="ff-blob" clipPathUnits="objectBoundingBox">
          <circle cx=".27" cy=".19" r=".19" />
          <circle cx=".73" cy=".19" r=".19" />
          <circle cx=".25" cy=".5" r=".2" />
          <circle cx=".75" cy=".5" r=".2" />
          <circle cx=".27" cy=".81" r=".19" />
          <circle cx=".73" cy=".81" r=".19" />
          <rect x=".2" y=".08" width=".6" height=".84" rx=".12" />
        </clipPath>
      </svg>
      {children}
    </div>
  );
}

function Hero() {
  const [activeTreat, setActiveTreat] = useState(0);
  const treat = HERO_TREATS[activeTreat];

  return (
    <section className="on-dark doodles relative overflow-hidden bg-berry text-white">
      <div className="container-page relative grid items-center gap-y-10 pt-8 pb-20 md:pt-14 lg:min-h-[760px] lg:grid-cols-[1.12fr_1fr_0.62fr] lg:gap-x-6 lg:pt-6 lg:pb-24">
        <div className="relative z-10 text-center lg:text-left">
          <m.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="text-[clamp(3.2rem,1.6rem+5.4vw,6rem)] leading-[1.02] font-bold tracking-[-0.03em]"
          >
            <span className="text-candy">{HERO.titleAccent}</span>
            <br />
            {HERO_TITLE_LINE_1}
            <br />
            {HERO_TITLE_LINE_2}
          </m.h1>
          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className="mx-auto mt-8 max-w-[470px] text-[16px] leading-[1.75] text-on-berry-muted lg:mx-0"
          >
            {HERO.body}
          </m.p>
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease }}
            className="mt-10 flex justify-center lg:justify-start"
          >
            <ButtonLink
              to="/menu"
              size="lg"
              iconRight={
                <ArrowRight
                  className="size-5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              }
              className="group"
            >
              {HERO.cta}
            </ButtonLink>
          </m.div>
        </div>

        <div className="relative flex flex-col items-center">
          <m.figure
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-4 flex flex-col items-center text-center"
          >
            <Stars value={5} showValue={false} size={15} />
            <blockquote className="mt-2 max-w-[300px] text-[15px] leading-snug">
              “{HERO.quote}”
            </blockquote>
          </m.figure>
          <Tilt3D className="w-full max-w-[380px]" maxTilt={8}>
            <div className="relative w-full">
              <div
                className="absolute inset-x-[8%] top-[12%] bottom-[2%] rounded-[44%] bg-[radial-gradient(closest-side,rgb(255_179_217/0.34),transparent)]"
                aria-hidden
              />
              <div
                key={treat.photo}
                className="relative motion-safe:animate-pop"
              >
                <Photo
                  name={treat.photo}
                  eager
                  fetchPriority="high"
                  alt={treat.alt}
                  className="relative w-full drop-shadow-[0_40px_40px_rgb(0_0_0/0.45)] motion-safe:animate-float"
                />
              </div>
            </div>
          </Tilt3D>
          <div
            className="mt-3 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Choose a featured treat"
          >
            {HERO_TREATS.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={activeTreat === index}
                onClick={() => setActiveTreat(index)}
                className={cx(
                  "round min-h-9 rounded-full border px-4 text-[13px] font-medium transition-colors duration-[var(--duration-fast)]",
                  activeTreat === index
                    ? "border-candy bg-candy text-ink"
                    : "border-white/30 bg-white/5 text-on-berry-muted hover:bg-white/10",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <Sparkle className="absolute bottom-[-6%] left-[-4%] size-10 motion-safe:animate-spin-slow lg:left-[-14%]" />
        </div>

        <div className="relative hidden flex-col items-start gap-6 lg:flex">
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="w-full max-w-[240px]"
          >
            <BlobFrame className="aspect-[0.92]">
              <div className="relative size-full bg-[linear-gradient(160deg,#ffc7e3,#ff7eb6)]">
                <Photo
                  name="biscoffCone"
                  fetchPriority="low"
                  className="absolute top-[18%] left-[-14%] w-[128%] -rotate-[12deg]"
                  alt="Biscoff waffle cone"
                />
                <Photo
                  name="miniPancakes"
                  fetchPriority="low"
                  className="absolute bottom-[2%] left-[38%] w-[46%] rotate-[8deg]"
                  alt=""
                />
              </div>
            </BlobFrame>
          </m.div>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-2"
          >
            <AvatarStack count={4} />
            <p className="mt-1 text-[15px]">{HERO.customers}</p>
            <span className="flex items-center gap-2">
              <Stars value={5} showValue={false} size={16} />
              <span className="text-[15px] font-medium">{HERO.rating}</span>
            </span>
          </m.div>
        </div>
      </div>
    </section>
  );
}

const MENU_CATEGORIES = [
  {
    id: "waffles",
    title: "Waffles",
    description: "Classic, chocolate, and red velvet waffle sandwiches.",
    image: "/category/waffle_category.webp",
    width: 536,
    height: 536,
  },
  {
    id: "pancakes",
    title: "Pancakes",
    description: "A new stack of pancake favorites is coming soon.",
    image: "/category/pancake_category.webp",
    width: 2600,
    height: 2600,
  },
  {
    id: "shakes",
    title: "Shakes",
    description: "Cool, creamy shakes are coming soon.",
    image: "/shakes/straberry_shake.webp",
    width: 736,
    height: 736,
  },
  {
    id: "cheesecakes",
    title: "Cheesecakes",
    description: "Rich cheesecake treats are coming soon.",
    image: "/category/chesecake_category.webp",
    width: 4096,
    height: 4096,
  },
];

function Categories() {
  return (
    <section
      className="mt-24 bg-blush md:mt-28"
      aria-labelledby="home-categories"
    >
      <div className="container-page py-16 md:py-20">
        <SectionHeading
          align="center"
          title={<span id="home-categories">Browse by category</span>}
          body="Choose a category to explore our menu."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_CATEGORIES.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.06}>
              <Link
                to={`/menu?category=${category.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-md)] bg-white shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)] hover:-translate-y-1 hover:shadow-[var(--shadow-float)]"
              >
                <img
                  src={category.image}
                  alt=""
                  width={category.width}
                  height={category.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-square object-center object-contain transition duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-6">
                  <span
                    className="round flex size-11 items-center justify-center rounded-full bg-candy-soft text-berry"
                    aria-hidden
                  >
                    <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <h3 className="mt-5 text-[20px] font-semibold text-berry">
                    {category.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">
                    {category.description}
                  </p>
                  <span className="mt-5 text-[14px] font-semibold text-rose">
                    Explore category
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsStrip() {
  return (
    <section
      className="container-page pt-24 pb-24 md:pt-28 md:pb-28"
      aria-labelledby="loved"
    >
      <SectionHeading
        align="split"
        title={<span id="loved">Loved by 1,500+ people a week</span>}
        body={
          <span className="inline-flex items-center gap-2 text-ink">
            <Star
              className="size-4 text-candy"
              fill="currentColor"
              strokeWidth={0}
              aria-hidden
            />
            4.8 average from verified orders
          </span>
        }
        action={
          <ButtonLink
            to="/reviews"
            variant="outline"
            size="sm"
            className="self-start"
          >
            Read all reviews
          </ButtonLink>
        }
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {REVIEWS.slice(0, 3).map((r, i) => (
          <Reveal key={r.name} delay={i * 0.06}>
            <ReviewCard review={r} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Home() {
  useDocumentTitle("");
  const reducedMotion = useReducedMotion();
  const [showSplash, setShowSplash] = useState(
    () => !hasShownWelcomeSplash && !reducedMotion,
  );

  useEffect(() => {
    hasShownWelcomeSplash = true;

    if (reducedMotion) {
      setShowSplash(false);
      return;
    }

    if (!showSplash) return;

    const timeout = window.setTimeout(() => setShowSplash(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion, showSplash]);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <m.div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-[100] grid place-items-center bg-berry px-6 text-center text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease }}
          >
            <m.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1, ease }}
            >
              <p className="text-3xl md:text-5xl font-semibold tracking-[0.2em] text-on-berry-muted uppercase">
                Welcome to
              </p>
              <p className="mt-3 text-5xl md:text-7xl font-bold tracking-tight sm:text-7xl">
                <span className="text-candy">The</span>
                <span className="italic">SweetStory</span>
              </p>
              <m.div
                aria-hidden="true"
                className="mx-auto mt-7 size-2 rounded-full bg-candy"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.35, 1] }}
                transition={{ duration: 0.65, delay: 0.35, ease }}
              />
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
      <Hero />
      <Categories />
      <ReviewsStrip />
    </>
  );
}
