import { Heart } from 'lucide-react'
import { type ReactNode } from 'react'
import { Link } from 'react-router'

import { MENU, categoryById, type Dish, type Review } from '../data'
import { cx } from '../lib/hooks'
import { useStore } from '../lib/store'
import { basePrice, dealFor, money, wasPrice } from '../shared/pricing'
import { Avatar, Badge, DishMeta, Photo, RatingPill, Stars, Tilt3D } from './Display'

export function Price({ dish, size = 'md' }: { dish: Dish; size?: 'sm' | 'md' | 'lg' }) {
  const was = wasPrice(dish)
  return (
    <span className="inline-flex items-baseline gap-2">
      <span className={cx('font-semibold tabular-nums', size === 'sm' && 'text-[15px]', size === 'md' && 'text-[20px]', size === 'lg' && 'text-[28px]')}>{money(basePrice(dish))}</span>
      {was && (
        <span className={cx('text-muted line-through tabular-nums', size === 'lg' ? 'text-[17px]' : 'text-[13px]')}>
          <span className="sr-only">was </span>
          {money(was)}
        </span>
      )}
    </span>
  )
}

export function SaveButton({ slug, name, className, force }: { slug: string; name: string; className?: string; force?: string }) {
  const { saved, toggleSaved } = useStore()
  const on = saved.includes(slug)
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from saved` : `Save ${name}`}
      onClick={() => toggleSaved(slug)}
      data-force={force}
      className={cx(
        'round relative z-[2] inline-flex size-10 items-center justify-center rounded-full transition-[color,transform,background-color] hov:bg-black/5 prs:scale-90',
        on ? 'text-coral' : 'text-muted hov:text-ink',
        className,
      )}
    >
      <Heart className={cx('size-[18px] transition-transform', on && 'scale-110')} fill={on ? 'currentColor' : 'none'} aria-hidden />
    </button>
  )
}

export function DishCard({ dish, saveable, force }: { dish: Dish; saveable?: boolean; force?: string }) {
  const deal = dealFor(dish.slug)
  return (
    <Tilt3D className="h-full" maxTilt={5}>
      <article
        data-force={force}
        className="group relative flex h-full flex-col rounded-[var(--radius-md)] bg-card p-5 transition-[background-color,transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out)] hov:-translate-y-1 hov:bg-card-2 hov:shadow-[var(--shadow-card)] has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-rose"
      >
        <div className="flex h-10 items-center justify-between">
          <div className="flex items-center gap-1">
            {saveable && <SaveButton slug={dish.slug} name={dish.name} className="-ml-2" />}
            {deal && <Badge tone="candy">{deal.off}% off</Badge>}
          </div>
          {dish.reviews > 0 ? <RatingPill value={dish.rating} /> : <Badge tone="neutral">New</Badge>}
        </div>
        <div className="flex aspect-[16/10] items-center justify-center">
          <Photo name={dish.photo} className="h-full w-auto max-w-[78%] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out)] group-hover:scale-[1.06] group-hover:-rotate-2" />
        </div>
        <h3 className="mt-4 text-[18px] leading-snug font-semibold">
          <Link to={`/menu/${dish.slug}`} className="stretched outline-none">
            {dish.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-[14px] text-muted">{categoryById(dish.category)?.name}</p>
        <DishMeta minutes={dish.minutes} calories={dish.calories} className="mt-2" />
        <div className="mt-4 flex items-center justify-between">
          <Price dish={dish} />
        </div>
      </article>
    </Tilt3D>
  )
}

export function ReviewCard({ review, tone = 'card' }: { review: Review; tone?: 'card' | 'white' }) {
  const dish = MENU.find((d) => d.slug === review.dish)
  return (
    <Tilt3D className="h-full" maxTilt={4}>
      <figure className={cx('flex h-full flex-col gap-4 rounded-[var(--radius-md)] p-6', tone === 'card' ? 'bg-card' : 'bg-white shadow-[var(--shadow-card)]')}>
        <Stars value={review.rating} showValue={false} size={16} />
        <blockquote className="flex-1 text-[16px] leading-relaxed">{review.body}</blockquote>
        <figcaption className="flex items-center gap-3">
          <Avatar index={review.avatar} />
          <div className="min-w-0">
            <p className="text-[15px] font-semibold">{review.name}</p>
            <p className="truncate text-[13px] text-muted">
              {dish ? (
                <Link to={`/menu/${dish.slug}`} className="hover:underline max-sm:inline-flex max-sm:min-h-10 max-sm:items-center">
                  {dish.name}
                </Link>
              ) : null}
              {', '}
              {new Date(review.date + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </p>
          </div>
        </figcaption>
      </figure>
    </Tilt3D>
  )
}

export function StatTile({ value, label, children }: { value: string; label: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 rounded-[var(--radius-md)] bg-card p-5">
      <span className="text-[30px] font-semibold tracking-[-0.02em]">{value}</span>
      <span className="text-[14px] text-muted">{label}</span>
      {children}
    </div>
  )
}
