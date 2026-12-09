import { Clock, Star } from 'lucide-react'
import { motion, useSpring } from 'motion/react'
import { useId, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'

import { AVATARS, PHOTOS, type PhotoKey } from '../data'
import { cx, useReducedMotion } from '../lib/hooks'

// ---------------------------------------------------------------------------
// Logo

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-2 text-white sm:gap-3', className)}>
      <img src="/logo/thesweetstory_logo.webp" alt="" aria-hidden className="size-14 shrink-0 rounded-full object-contain sm:size-[68px]" />
      <span className="flex min-w-0 flex-col gap-1">
        <span className="whitespace-nowrap text-[20px] leading-none font-bold tracking-[-0.06em] sm:text-[24px]">
          <span className="text-candy">The</span>
          <span className="italic">SweetStory</span>
        </span>
        <span className="whitespace-nowrap text-[8px] font-semibold tracking-[0.14em] text-on-berry-muted uppercase sm:text-[9px] sm:tracking-[0.18em]">Your daily dose of sweet</span>
      </span>
    </span>
  )
}

export function Tilt3D({ children, className, maxTilt = 6 }: { children: ReactNode; className?: string; maxTilt?: number }) {
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 180, damping: 22, mass: 0.6 })
  const rotateY = useSpring(0, { stiffness: 180, damping: 22, mass: 0.6 })

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }
  const tilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    rotateX.set(-y * maxTilt)
    rotateY.set(x * maxTilt)
  }

  return (
    <motion.div
      onPointerMove={tilt}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{ rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
      className={cx('will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}
// ---------------------------------------------------------------------------
// Photo: every image goes through PHOTOS in data.ts

export function Photo({ name, className, alt, eager }: { name: PhotoKey; className?: string; alt?: string; eager?: boolean }) {
  const p = PHOTOS[name]
  return <img src={p.src} alt={alt ?? p.alt} className={cx('select-none object-contain', className)} draggable={false} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function AvatarStack({ count = 4, className }: { count?: number; className?: string }) {
  return (
    <div className={cx('flex', className)}>
      {AVATARS.slice(0, count).map((src, i) => (
        <img key={src} src={src} alt="" className="round -ml-2.5 size-11 rounded-full border-2 border-berry first:ml-0" style={{ zIndex: count - i }} />
      ))}
    </div>
  )
}

export function Avatar({ index, className }: { index: number; className?: string }) {
  return <img src={AVATARS[index % AVATARS.length]} alt="" className={cx('round size-11 rounded-full', className)} />
}

// ---------------------------------------------------------------------------
// Badge

export type BadgeTone = 'candy' | 'rose' | 'blush' | 'coral' | 'neutral' | 'berry'

export function Badge({ tone = 'candy', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex h-6 items-center gap-1 rounded-[8px] px-2 text-[12px] font-semibold leading-none whitespace-nowrap',
        tone === 'candy' && 'bg-candy text-ink',
        tone === 'rose' && 'bg-rose text-white',
        tone === 'blush' && 'bg-blush-soft text-berry',
        tone === 'coral' && 'bg-coral-ink text-white',
        tone === 'neutral' && 'bg-card text-muted',
        tone === 'berry' && 'bg-white/12 text-white',
        className,
      )}
    >
      {children}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Stars

export function Stars({ value, size = 14, showValue = true, className }: { value: number; size?: number; showValue?: boolean; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1', className)}>
      <span className="inline-flex" role="img" aria-label={`Rated ${value} out of 5`}>
        {[0, 1, 2, 3, 4].map((i) => {
          const fill = Math.max(0, Math.min(1, value - i))
          return (
            <span key={i} className="relative" style={{ width: size, height: size }}>
              <Star className="absolute inset-0 text-line-strong" style={{ width: size, height: size }} fill="currentColor" strokeWidth={0} aria-hidden />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="text-candy" style={{ width: size, height: size }} fill="currentColor" strokeWidth={0} aria-hidden />
              </span>
            </span>
          )
        })}
      </span>
      {showValue && <span className="text-[13px] font-medium tabular-nums">{value.toFixed(1)}</span>}
    </span>
  )
}

export function RatingPill({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1 text-[14px] font-medium', className)}>
      <Star className="size-4 text-candy" fill="currentColor" strokeWidth={0} aria-hidden />
      <span className="sr-only">Rated </span>
      {value.toFixed(1)}
    </span>
  )
}

/** A 1 to 5 star picker built on radio inputs, so arrows and Space work. */
export function StarInput({ value, onChange, error, name = 'rating', disabled }: { value: number; onChange: (v: number) => void; error?: string; name?: string; disabled?: boolean }) {
  const id = useId()
  const [hovered, setHovered] = useState(0)
  const preview = hovered || value
  const ratingLabels = ['', 'Not for me', 'Could be better', 'Good', 'Really good', 'Loved it']
  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined} aria-invalid={error ? true : undefined} disabled={disabled}>
      <legend className="mb-2 text-[14px] font-medium">How was your treat?</legend>
      <div className="flex gap-1" onMouseLeave={() => setHovered(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <label
            key={n}
            className={cx('group relative cursor-pointer', disabled && 'cursor-not-allowed opacity-50')}
            onMouseEnter={() => setHovered(n)}
            onFocus={() => setHovered(n)}
            onBlur={() => setHovered(0)}
          >
            <input type="radio" name={name} value={n} checked={value === n} onChange={() => onChange(n)} className="peer sr-only" required />
            <span className="round flex size-11 items-center justify-center rounded-full transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-rose group-hover:bg-card peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
              <Star className={cx('size-7 transition-[color,transform] group-hover:scale-110', n <= preview ? 'text-candy' : 'text-line-strong')} fill="currentColor" strokeWidth={0} aria-hidden />
            </span>
            <span className="sr-only">{n} star{n > 1 ? 's' : ''} — {ratingLabels[n]}</span>
          </label>
        ))}
      </div>
      <p className="mt-1 min-h-5 text-[13px] text-muted">{preview ? `${preview} star${preview === 1 ? '' : 's'} · ${ratingLabels[preview]}` : 'Select a star rating to get started.'}</p>
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-[13px] text-coral-ink">
          {error}
        </p>
      )}
    </fieldset>
  )
}

// ---------------------------------------------------------------------------
// Meta row: "18 min | 450 kcal"

export function DishMeta({ minutes, calories, className }: { minutes: number; calories?: number; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1.5 text-[13px] text-muted', className)}>
      <Clock className="size-3.5" aria-hidden />
      {minutes} min
      {calories !== undefined && (
        <>
          <span aria-hidden>|</span>
          <span className="sr-only">,</span> {calories} kcal
        </>
      )}
    </span>
  )
}

// ---------------------------------------------------------------------------
// Chip (toggle filter)

export function Chip({
  selected,
  onClick,
  children,
  icon,
  force,
  disabled,
}: {
  selected?: boolean
  onClick?: () => void
  children: ReactNode
  icon?: ReactNode
  force?: string
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      data-force={force}
      disabled={disabled}
      className={cx(
        'round inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-colors duration-[var(--duration-fast)] prs:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none',
        selected ? 'border-berry bg-berry text-white' : 'border-line-strong bg-white text-ink hov:border-berry hov:bg-blush-soft',
      )}
    >
      {icon}
      {children}
    </button>
  )
}

// ---------------------------------------------------------------------------
// Section heading

export function SectionHeading({
  title,
  body,
  align = 'left',
  action,
  className,
  as: As = 'h2',
}: {
  title: ReactNode
  body?: ReactNode
  align?: 'left' | 'center' | 'split'
  action?: ReactNode
  className?: string
  as?: 'h1' | 'h2'
}) {
  if (align === 'split')
    return (
      <div className={cx('flex flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-10', className)}>
        <As className="max-w-[440px] text-[clamp(1.9rem,1.2rem+1.8vw,2.4rem)] leading-[1.12] font-semibold">{title}</As>
        {(body || action) && (
          <div className="flex max-w-[400px] flex-col gap-4 md:pt-2">
            {body && <p className="text-[14px] leading-relaxed text-muted">{body}</p>}
            {action}
          </div>
        )}
      </div>
    )
  return (
    <div className={cx('flex flex-col gap-3', align === 'center' && 'items-center text-center', className)}>
      <As className="text-[clamp(1.9rem,1.2rem+1.8vw,2.6rem)] leading-[1.1] font-semibold">{title}</As>
      {body && <p className="max-w-[560px] text-[16px] leading-relaxed text-muted">{body}</p>}
      {action}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Empty state

export function EmptyState({ icon, title, body, action, tone = 'card' }: { icon?: ReactNode; title: string; body?: string; action?: ReactNode; tone?: 'card' | 'plain' }) {
  return (
    <div className={cx('flex flex-col items-center gap-3 px-6 py-14 text-center', tone === 'card' && 'rounded-[var(--radius-lg)] bg-card')}>
      {icon && <div className="round mb-1 flex size-16 items-center justify-center rounded-full bg-white text-berry shadow-[var(--shadow-card)] [&_svg]:size-7">{icon}</div>}
      <h3 className="text-[20px] font-semibold">{title}</h3>
      {body && <p className="max-w-[360px] text-[15px] text-muted">{body}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Reveal on scroll

export function Reveal({ children, delay = 0, className, y = 18 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
