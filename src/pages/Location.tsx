import { ArrowUpRight, CakeSlice, Clock3, Cookie, Grid2X2, Layers3, MapPin } from 'lucide-react'

import { SectionHeading } from '../components/Display'
import { PageHeader } from '../components/Layout'
import { SITE } from '../data'
import { useDocumentTitle } from '../lib/hooks'

const mapQuery = encodeURIComponent(SITE.address)
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const mapEmbedUrl = `https://maps.google.com/maps?hl=en&q=${mapQuery}&z=14&output=embed`

const treats = [
  { icon: Grid2X2, name: 'Golden waffles', detail: 'Crisp-edged, warm and ready for your favourite toppings.' },
  { icon: Layers3, name: 'Fluffy pancakes', detail: 'Soft, comforting stacks for a little everyday indulgence.' },
  { icon: CakeSlice, name: 'Creamy cheesecakes', detail: 'A smooth, rich slice for when only dessert will do.' },
  { icon: Cookie, name: 'Fudgy brownies', detail: 'Deep chocolate flavour in every satisfying bite.' },
]

export function LocationPage() {
  useDocumentTitle('Location & hours')

  return (
    <>
      <PageHeader
        crumb="Visit TheSweetStory"
        title={
          <>
            Your next sweet moment starts in <span className="text-candy">Sector 52</span>
          </>
        }
        body="Find us in Noida for golden waffles, fluffy pancakes and all your favourite sweet treats."
      >
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="round mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-candy px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-candy-2"
        >
          Get directions <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </PageHeader>

      <section className="container-page grid gap-6 py-14 md:py-20 lg:grid-cols-[0.82fr_1.18fr]" aria-label="Visit TheSweetStory">
        <div className="flex flex-col gap-5">
          <div className="rounded-[var(--radius-lg)] border border-line bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
            <span className="round mb-5 flex size-12 items-center justify-center rounded-full bg-blush-soft text-berry">
              <MapPin className="size-5" aria-hidden />
            </span>
            <p className="text-[13px] font-semibold tracking-[0.12em] text-rose uppercase">Come say hello</p>
            <h2 className="mt-2 text-[26px] leading-tight font-semibold">Find us in Noida</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-muted">{SITE.address}</p>
            <a href={directionsUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-10 items-center gap-2 text-[15px] font-semibold text-rose hover:underline">
              Open in Google Maps <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>

          <div className="on-dark rounded-[var(--radius-lg)] bg-berry p-6 text-white shadow-[var(--shadow-card)] md:p-8">
            <span className="round mb-5 flex size-12 items-center justify-center rounded-full bg-white/10 text-candy">
              <Clock3 className="size-5" aria-hidden />
            </span>
            <p className="text-[13px] font-semibold tracking-[0.12em] text-candy uppercase">Opening hours</p>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-[16px] text-on-berry-muted">{SITE.hours[0].days}</p>
              <p className="text-[22px] font-semibold">{SITE.hours[0].time}</p>
            </div>
            <p className="mt-4 border-t border-white/15 pt-4 text-[14px] leading-relaxed text-on-berry-muted">
              Drop in for an evening treat. We would love to make your day a little sweeter.
            </p>
          </div>
        </div>

        <div className="relative min-h-[340px] overflow-hidden rounded-[var(--radius-lg)] border border-line bg-card shadow-[var(--shadow-card)] md:min-h-[480px]">
          <iframe
            title="Map showing TheSweetStory in Sector 52, Noida"
            src={mapEmbedUrl}
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      <section className="bg-blush py-16 md:py-20" aria-labelledby="sweetstory">
        <div className="container-page">
          <SectionHeading
            title={<span id="sweetstory">A little more about TheSweetStory</span>}
            body="We believe every good day deserves something sweet. From familiar favourites to a little chocolatey indulgence, there is a treat for every kind of craving."
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {treats.map(({ icon: Icon, name, detail }) => (
              <article key={name} className="rounded-[var(--radius-md)] bg-white p-5 shadow-[var(--shadow-card)] md:p-6">
                <span className="round mb-5 flex size-11 items-center justify-center rounded-full bg-blush-soft text-berry">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="text-[18px] font-semibold">{name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
