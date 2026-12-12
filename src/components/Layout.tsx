import { Menu } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { FOOTER, NAV, SITE } from '../data'
import { cx, postJson } from '../lib/hooks'
import { validateSubscribe } from '../shared/validation'
import { Button, IconButton } from './Button'
import { Logo } from './Display'
import { Input } from './Form'
import { Drawer } from './Overlay'

const CURRENT_YEAR = new Date().getFullYear()

// ---------------------------------------------------------------------------
// Nav

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setMenuOpen(false), [location.pathname])
  useEffect(() => {
    const on = () => {
      const next = window.scrollY > 12
      setScrolled((prev) => (prev === next ? prev : next))
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const link = ({ isActive }: { isActive: boolean }) =>
    cx(
      'relative inline-flex h-10 items-center text-[15px] transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:rounded-full after:bg-candy after:transition-transform after:duration-[var(--duration-base)]',
      isActive ? 'text-white after:scale-x-100' : 'text-white/85 after:scale-x-0 hover:text-white hover:after:scale-x-100',
    )

  return (
    <header className={cx('on-dark sticky top-0 z-40 bg-berry transition-shadow duration-[var(--duration-base)]', scrolled && 'shadow-[0_10px_30px_-18px_rgb(0_0_0/0.6)]')}>
      <a href="#main" className="sr-only rounded-full bg-candy px-4 py-2 text-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50">
        Skip to content
      </a>
      <div className="container-page flex h-[84px] items-center justify-between gap-6">
        <Link to="/" aria-label={`${SITE.name} home`} className="rounded-[10px]">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={link}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <IconButton tone="outline-light" size="sm" aria-label="Open menu" onClick={() => setMenuOpen(true)} aria-expanded={menuOpen}>
            <Menu aria-hidden />
          </IconButton>
        </div>
      </div>
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} title="Menu">
        <nav aria-label="Mobile" className="flex flex-col p-4">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) => cx('flex min-h-14 items-center rounded-[var(--radius-sm)] px-4 text-[18px] font-medium', isActive ? 'bg-blush-soft text-berry' : 'hover:bg-card')}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      </Drawer>
    </header>
  )
}

/** The berry band that opens every inner page, continuing the nav. */
export function PageHeader({
  title,
  body,
  children,
  crumb,
  media,
  bodyClassName,
}: {
  title: ReactNode
  body?: ReactNode
  children?: ReactNode
  crumb?: ReactNode
  media?: ReactNode
  bodyClassName?: string
}) {
  return (
    <section className="on-dark doodles relative overflow-hidden bg-berry text-white">
      <div
        className={cx(
          'container-page pt-8 pb-14 md:pt-12 md:pb-20',
          media ? 'grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]' : undefined,
        )}
      >
        <div>
          {crumb && <div className="mb-4 text-[14px] text-on-berry-muted">{crumb}</div>}
          <h1 className="max-w-[760px] text-[clamp(2.4rem,1.4rem+3vw,4rem)] leading-[1.04] font-bold">{title}</h1>
          {body && (
            <p
              className={cx(
                "mt-4 max-w-[560px] text-[17px] leading-relaxed text-on-berry-muted",
                bodyClassName,
              )}
            >
              {body}
            </p>
          )}
          {children}
        </div>
        {media && <div className="mx-auto w-full max-w-[460px] lg:max-w-none">{media}</div>}
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Newsletter + footer

export function NewsletterForm({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [error, setError] = useState<string>()
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const errors = validateSubscribe({ email })
    if (errors.email) return setError(errors.email)
    setError(undefined)
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (res.ok) setState('done')
    else {
      setState('idle')
      setError(res.fieldErrors?.email ?? res.error)
    }
  }
  if (state === 'done')
    return (
      <p role="status" className={cx('rounded-full px-5 py-3 text-[15px] font-medium', tone === 'dark' ? 'bg-white/10 text-white' : 'bg-blush-soft text-berry')}>
        You are on the list. First deal lands this week.
      </p>
    )
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <label htmlFor={`nl-${tone}`} className="sr-only">
          Email address
        </label>
        <Input
          id={`nl-${tone}`}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `nl-${tone}-err` : undefined}
          className="round min-w-[200px] flex-1 rounded-full"
        />
        <Button type="submit" variant="candy" loading={state === 'loading'} className="shrink-0">
          Subscribe
        </Button>
      </div>
      {error && (
        <p id={`nl-${tone}-err`} className={cx('pl-4 text-[13px]', tone === 'dark' ? 'text-candy' : 'text-coral-ink')}>
          {error}
        </p>
      )}
    </form>
  )
}

export function Footer() {
  return (
    <footer className="on-dark doodles bg-berry text-white">
      <div className="container-page grid gap-12 pt-16 pb-10 md:grid-cols-[1.3fr_2fr]">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-[340px] text-[15px] leading-relaxed text-on-berry-muted">{FOOTER.blurb}</p>
          <div className="text-[14px] text-on-berry-muted">
            <p>{SITE.address}</p>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1.6fr]">
          {FOOTER.columns.map((c) => (
            <div key={c.title}>
              <h2 className="mb-3 text-[15px] font-semibold text-candy">{c.title}</h2>
              <ul className="flex flex-col">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 items-center text-[15px] text-on-berry-muted hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-2 text-[15px] font-semibold text-candy">{FOOTER.newsletter.title}</h2>
            <p className="mb-4 text-[14px] text-on-berry-muted">{FOOTER.newsletter.body}</p>
            <NewsletterForm />
          </div>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] text-on-berry-muted sm:flex-row sm:justify-between">
        <p>
          © {CURRENT_YEAR} {SITE.name}. Demo storefront: no payments are taken.
        </p>
        <p>
          {SITE.hours[0].days} {SITE.hours[0].time}
        </p>
      </div>
    </footer>
  )
}
