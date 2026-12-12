import { ArrowRight, Heart, Sparkles } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { Photo, Reveal, SectionHeading } from '../components/Display'
import { PageHeader } from '../components/Layout'
import { useDocumentTitle } from '../lib/hooks'

const PROMISES = [
  {
    title: 'Freshly Prepared',
    body: 'We prepare our treats with care so you can enjoy them at their best.',
  },
  {
    title: 'Delicious Flavours',
    body: 'We bring together enjoyable flavours and tempting combinations for every dessert lover.',
  },
  {
    title: 'Quality & Care',
    body: 'We focus on careful preparation, presentation and consistency in every order.',
  },
  {
    title: 'Made for Smiles',
    body: 'Your happiness is what makes our story special. Every customer and every visit matters to us.',
  },
]

export function OurStoryPage() {
  useDocumentTitle('Our Story')

  return (
    <>
      <PageHeader
        title="Every Sweet Moment Has a Story."
        body="Welcome to TheSweetStory, where every bite brings a little happiness, every flavour creates a memory, and every dessert makes an ordinary moment feel special. We're here to make your everyday moments a little sweeter, one delicious bite at a time."
      >
        <p className="mt-5 text-[16px] font-semibold text-candy">Stay Sweet. Make Memories.</p>
        <ButtonLink to="/menu" size="lg" iconRight={<ArrowRight className="size-5" aria-hidden />} className="mt-7">
          Explore the menu
        </ButtonLink>
      </PageHeader>

      <section className="container-page grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16" aria-labelledby="story-origin">
        <div>
          <SectionHeading
            title={<span id="story-origin">A Little Dream, A Lot of Sweetness.</span>}
            body="The story behind TheSweetStory began with a love for desserts and a dream of creating something that brings people together."
          />
          <div className="mt-6 flex flex-col gap-4 text-[16px] leading-relaxed text-muted">
            <p>
              TheSweetStory was born from the belief that happiness doesn't always need a big reason. Sometimes, it's found in a warm, freshly prepared waffle, a rich chocolate drizzle, a delicious pancake or a refreshing drink shared with your favourite people.
            </p>
            <p>
              What started as a small dream became our passion to create a dessert experience that people would love, remember and come back for.
            </p>
            <p>We're not just here to serve desserts. We're here to add sweetness to your everyday life.</p>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[500px] overflow-hidden rounded-[var(--radius-xl)] bg-blush">
          <Photo name="waffleBoard" alt="A board of freshly made waffles to share" className="absolute top-[4%] left-[1%] w-[80%]" />
          <Photo name="classicWaffle" alt="" className="absolute right-[-3%] bottom-[1%] w-[48%] drop-shadow-[var(--shadow-food)]" />
          <Photo name="caramelShake" alt="" className="absolute top-[4%] right-[4%] w-[23%]" />
        </div>
      </section>

      <section className="bg-card py-16 md:py-20" aria-labelledby="our-passion">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 relative mx-auto aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-[var(--radius-lg)] bg-blush lg:order-1">
            <Photo name="miniRoyalPancake" alt="Mini pancakes topped for a sweet treat" className="absolute inset-0 size-full object-contain p-5" />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading
              title={<span id="our-passion">Made with Love. Served with Happiness.</span>}
              body="For us, desserts are more than just something sweet to eat. They're little moments of joy."
            />
            <div className="mt-6 flex flex-col gap-4 text-[16px] leading-relaxed text-muted">
              <p>We love experimenting with flavours, creating delightful combinations and bringing together the textures and tastes that make every dessert enjoyable.</p>
              <p>From chocolate lovers to waffle enthusiasts, we want everyone to find something that makes them smile.</p>
              <p>Our goal is simple: make every visit feel special and every bite worth remembering.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-20" aria-labelledby="our-promise">
        <SectionHeading
          align="center"
          title={<span id="our-promise">Good Taste. Happy Moments.</span>}
          body="At TheSweetStory, we believe that a great dessert experience comes from the little things."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROMISES.map((promise, index) => (
            <Reveal key={promise.title} delay={index * 0.06} className="h-full">
              <article className="h-full rounded-[var(--radius-md)] bg-card p-6">
                <span className="round mb-5 flex size-12 items-center justify-center rounded-full bg-white text-rose shadow-[var(--shadow-card)]">
                  {index === 3 ? <Heart className="size-5" aria-hidden /> : <Sparkles className="size-5" aria-hidden />}
                </span>
                <h3 className="text-[19px] font-semibold">{promise.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{promise.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="on-dark doodles bg-berry py-16 text-white md:py-20" aria-labelledby="our-philosophy">
        <div className="container-page">
          <div className="mx-auto max-w-[780px] text-center">
            <p className="mb-4 text-[14px] font-semibold tracking-[0.12em] text-candy uppercase">Our Philosophy</p>
            <h2 id="our-philosophy" className="text-[clamp(2rem,1.3rem+2.5vw,3rem)] leading-tight font-semibold">Life Is Better with Something Sweet.</h2>
            <p className="mt-6 text-[16px] leading-relaxed text-on-berry-muted">
              We believe the best memories are often made in the simplest moments. A quick dessert break with friends, a little treat after a long day, a celebration with family or simply satisfying your chocolate cravings — every moment deserves something special.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-on-berry-muted">That's the feeling we want TheSweetStory to bring to your life. Because sometimes, all you need is a little sweetness to make your day better.</p>
          </div>
        </div>
      </section>

      <section className="container-page grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16" aria-labelledby="big-dreams">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-[var(--radius-lg)] bg-blush">
          <Photo name="redVelvetWaffle" alt="A red velvet waffle made for sharing" className="absolute inset-0 size-full object-contain p-5" />
        </div>
        <div>
          <SectionHeading
            title={<span id="big-dreams">Small Beginnings. Big Dreams.</span>}
            body="A Dream Behind Every Bite"
          />
          <div className="mt-6 flex flex-col gap-4 text-[16px] leading-relaxed text-muted">
            <p>TheSweetStory is more than a business idea. It's a dream built with passion, dedication and the courage to start something of our own.</p>
            <p>We're beginning with a simple goal: to bring delicious waffles, pancakes and refreshing drinks to people who love good desserts. But our dream doesn't stop here.</p>
            <p>We hope to grow TheSweetStory into a brand that people recognise, trust and love — a place where every customer becomes part of our journey.</p>
            <p>Every order, every smile and every kind word helps us write the next chapter of our story. And we're just getting started!</p>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 md:py-20" aria-label="Our mission and vision">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <article className="rounded-[var(--radius-lg)] bg-white p-7 shadow-[var(--shadow-card)] md:p-9">
            <p className="mb-3 text-[14px] font-semibold tracking-[0.12em] text-rose uppercase">Our Mission</p>
            <h2 className="text-[clamp(1.7rem,1.2rem+1.5vw,2.2rem)] leading-tight font-semibold">Spreading Happiness, One Bite at a Time.</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              Our mission is to make delicious dessert experiences accessible, enjoyable and memorable. We want to create a welcoming experience where people can enjoy their favourite treats, discover new flavours and make beautiful memories without needing a special occasion.
            </p>
          </article>
          <article className="rounded-[var(--radius-lg)] bg-white p-7 shadow-[var(--shadow-card)] md:p-9">
            <p className="mb-3 text-[14px] font-semibold tracking-[0.12em] text-rose uppercase">Our Vision</p>
            <h2 className="text-[clamp(1.7rem,1.2rem+1.5vw,2.2rem)] leading-tight font-semibold">From a Sweet Little Dream to Something Bigger.</h2>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              We dream of building TheSweetStory into a recognised dessert brand with a unique identity, a loyal community and a growing family of dessert lovers. As we grow, we want to keep the same passion, creativity and customer-first approach that inspired us to begin.
            </p>
            <p className="mt-4 text-[15px] font-medium text-berry">One cart, one customer and one sweet memory at a time.</p>
          </article>
        </div>
      </section>

      <section className="on-dark doodles bg-berry py-16 text-white md:py-20" aria-labelledby="customer-message">
        <div className="container-page mx-auto max-w-[900px] text-center">
          <p className="mb-4 text-[14px] font-semibold tracking-[0.12em] text-candy uppercase">A Message to Our Customers</p>
          <h2 id="customer-message" className="text-[clamp(2rem,1.3rem+2.5vw,3rem)] leading-tight font-semibold">You Are Part of Our Story.</h2>
          <div className="mx-auto mt-6 max-w-[700px] space-y-4 text-[16px] leading-relaxed text-on-berry-muted">
            <p>Every brand has a story, but the people who become part of it make that story meaningful.</p>
            <p>Thank you for choosing TheSweetStory, supporting our little dream and giving us the opportunity to add sweetness to your day. Whether it's your first visit or your hundredth, we're happy to have you here.</p>
            <p>We can't wait to create more delicious moments with you.</p>
          </div>
          <p className="mt-7 text-[16px] font-semibold text-white">With Love,<br />Team TheSweetStory <span aria-hidden="true">❤️</span></p>
        </div>
      </section>

      <section className="container-page py-16 md:py-20" aria-labelledby="sweet-moment">
        <Reveal className="rounded-[var(--radius-xl)] bg-candy-soft px-6 py-12 text-center md:px-12 md:py-16">
          <SectionHeading
            align="center"
            title={<span id="sweet-moment">Ready to Create Your Sweet Moment?</span>}
            body="Explore our delicious collection of waffles, pancakes and refreshing drinks. Find your favourite flavour, bring your favourite people and let us make your day a little sweeter."
          />
          <p className="mt-5 text-[16px] font-semibold text-berry">Every Bite Tells a Story. What's Yours?</p>
          <ButtonLink to="/menu" variant="rose" size="lg" iconRight={<ArrowRight className="size-5" aria-hidden />} className="mt-7">
            Explore the menu
          </ButtonLink>
        </Reveal>
      </section>
    </>
  )
}
