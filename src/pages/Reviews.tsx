import { ArrowDown, MessageSquareText, Star } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { ReviewCard } from '../components/Cards'
import { Chip, EmptyState, Photo, StarInput, Stars } from '../components/Display'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Form'
import { PageHeader } from '../components/Layout'
import { MENU, REVIEWS, type Review } from '../data'
import { postJson, useDocumentTitle } from '../lib/hooks'
import { useStore } from '../lib/store'
import { validateReview, type FieldErrors } from '../shared/validation'

const KEY = 'waffly-reviews'
const REVIEW_PROMPTS = ['Taste', 'Texture', 'Portion', 'Presentation'] as const
const REVIEW_LIMIT = 600

const canAddPrompt = (body: string, prompt: string) => {
  const starter = `${prompt}: `
  const trimmedBody = body.trimEnd()
  return !body.split('\n').some((line) => line.startsWith(starter)) && trimmedBody.length + (trimmedBody ? 1 : 0) + starter.length <= REVIEW_LIMIT
}

function loadMine(): Review[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Review[]
  } catch {
    return []
  }
}

export function ReviewsPage() {
  useDocumentTitle('Reviews')
  const [params] = useSearchParams()
  const { markReviewed } = useStore()
  const [mine, setMine] = useState<Review[]>(loadMine)
  const [filter, setFilter] = useState<number | 0>(0)
  const [form, setForm] = useState({ name: '', dish: params.get('dish') ?? '', rating: 0, body: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [state, setState] = useState<{ loading?: boolean; error?: string; done?: boolean }>({})

  const all = useMemo(() => [...mine, ...REVIEWS], [mine])
  const average = all.reduce((n, r) => n + r.rating, 0) / all.length
  const counts = [5, 4, 3, 2, 1].map((s) => ({ s, n: all.filter((r) => r.rating === s).length }))
  const shown = filter ? all.filter((r) => r.rating === filter) : all
  const selectedDish = MENU.find((dish) => dish.slug === form.dish)

  const clearError = (field: string) => {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    setState((current) => (current.error || current.done ? {} : current))
  }

  const addPrompt = (prompt: string) => {
    if (!canAddPrompt(form.body, prompt)) return
    const starter = `${prompt}: `
    setForm((current) => {
      if (!canAddPrompt(current.body, prompt)) return current
      const body = current.body.trimEnd()
      const addition = `${body ? '\n' : ''}${starter}`
      return { ...current, body: `${body}${addition}` }
    })
    clearError('body')
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const local = validateReview(form)
    setErrors(local)
    if (Object.keys(local).length) return setState({ error: 'Please check the highlighted fields.' })
    setState({ loading: true })
    const res = await postJson('/api/reviews', form)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      return setState({ error: res.error })
    }
    const review: Review = { name: form.name.trim(), avatar: Math.floor(Math.random() * 6), rating: form.rating, date: new Date().toISOString().slice(0, 10), dish: form.dish, body: form.body.trim() }
    const next = [review, ...mine]
    setMine(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* storage unavailable */
    }
    const order = params.get('order')
    if (order) markReviewed(order)
    setForm({ name: '', dish: '', rating: 0, body: '' })
    setFilter(0)
    setState({ done: true })
  }

  return (
    <>
      <PageHeader title="Reviews" body="Tried one of our waffles, mini pancakes, shakes, or coffees? Share what you loved and help someone find their next favourite.">
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-[56px] leading-none font-bold">{average.toFixed(1)}</span>
          <span className="flex flex-col gap-1">
            <Stars value={Math.round(average * 10) / 10} showValue={false} size={20} />
            <span className="text-[14px] text-on-berry-muted">from {all.length} customer reviews</span>
          </span>
        </div>
        <a
          href="#write"
          className="round mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-candy px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-candy-2"
        >
          Share your experience <ArrowDown className="size-4" aria-hidden />
        </a>
      </PageHeader>

      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1fr_1.7fr] lg:py-16">
        <aside className="flex min-w-0 flex-col gap-8 lg:sticky lg:top-[108px] lg:self-start">
          <section aria-labelledby="breakdown" className="rounded-[var(--radius-lg)] bg-card p-6">
            <h2 id="breakdown" className="mb-4 text-[18px] font-semibold">
              Rating breakdown
            </h2>
            <ul className="flex flex-col gap-2.5">
              {counts.map(({ s, n }) => (
                <li key={s} className="flex items-center gap-3 text-[14px]">
                  <span className="flex w-8 items-center gap-1 tabular-nums">
                    {s} <Star className="size-3.5 text-candy" fill="currentColor" strokeWidth={0} aria-hidden />
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-white" aria-hidden>
                    <span className="block h-full rounded-full bg-candy transition-[width] duration-500" style={{ width: `${all.length ? (n / all.length) * 100 : 0}%` }} />
                  </span>
                  <span className="w-6 text-right text-muted tabular-nums">{n}</span>
                  <span className="sr-only">
                    {n} reviews with {s} stars
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section id="write" aria-labelledby="write-h" className="scroll-mt-28 rounded-[var(--radius-lg)] border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <div className="mb-5 flex items-start gap-3">
              <span className="round flex size-11 shrink-0 items-center justify-center rounded-full bg-blush-soft text-berry">
                <MessageSquareText className="size-5" aria-hidden />
              </span>
              <div>
                <h2 id="write-h" className="text-[18px] font-semibold">
                  Tell us what you think
                </h2>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">Your honest feedback helps everyone find their next favourite.</p>
              </div>
            </div>
            {state.done && (
              <div className="mb-5">
                <FormMessage tone="success">Thank you for sharing. Your review has been added to the list.</FormMessage>
              </div>
            )}
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <StarInput
                value={form.rating}
                onChange={(rating) => {
                  setForm((current) => ({ ...current, rating }))
                  clearError('rating')
                }}
                error={errors.rating}
                disabled={state.loading}
              />
              <Field label="Your name" error={errors.name} hint="This name will appear with your review.">
                <Input
                  autoComplete="name"
                  value={form.name}
                  minLength={2}
                  maxLength={60}
                  required
                  onChange={(e) => {
                    setForm((current) => ({ ...current, name: e.target.value }))
                    clearError('name')
                  }}
                  disabled={state.loading}
                />
              </Field>
              <Field label="Which treat did you try?" error={errors.dish}>
                <Select
                  value={form.dish}
                  required
                  onChange={(e) => {
                    setForm((current) => ({ ...current, dish: e.target.value }))
                    clearError('dish')
                  }}
                  disabled={state.loading}
                >
                  <option value="">Choose a dish</option>
                  {MENU.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </Select>
              </Field>
              {selectedDish && (
                <div className="flex items-center gap-3 rounded-[var(--radius-sm)] bg-card p-3">
                  <Photo name={selectedDish.photo} className="size-14 shrink-0 rounded-lg bg-white p-1" alt="" />
                  <p className="text-[14px] text-muted">
                    You are reviewing <span className="font-semibold text-ink">{selectedDish.name}</span>
                  </p>
                </div>
              )}
              <div>
                <p className="mb-2 text-[14px] font-medium">Need a starting point?</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Add a review prompt">
                  {REVIEW_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => addPrompt(prompt)}
                      disabled={state.loading || !canAddPrompt(form.body, prompt)}
                      className="round min-h-9 rounded-full border border-line-strong px-3 text-[13px] text-muted transition-colors hover:border-rose hover:bg-blush-soft hover:text-berry disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      + {prompt}
                    </button>
                  ))}
                </div>
              </div>
              <Field label="Your review" error={errors.body} hint={`${form.body.length} / ${REVIEW_LIMIT} characters; at least 10`}>
                <Textarea
                  value={form.body}
                  minLength={10}
                  required
                  onChange={(e) => {
                    setForm((current) => ({ ...current, body: e.target.value }))
                    clearError('body')
                  }}
                  placeholder="What stood out about the taste, texture, or toppings?"
                  maxLength={REVIEW_LIMIT}
                  disabled={state.loading}
                />
              </Field>
              {state.error && <FormMessage tone="error">{state.error}</FormMessage>}
              <Button type="submit" variant="rose" loading={state.loading}>
                Share my review
              </Button>
            </form>
          </section>
        </aside>

        <section aria-labelledby="all-reviews" className="min-w-0">
          <h2 id="all-reviews" className="sr-only">
            All reviews
          </h2>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0" role="group" aria-label="Filter by rating">
            <Chip selected={filter === 0} onClick={() => setFilter(0)}>
              All
            </Chip>
            {[5, 4, 3, 2, 1].map((s) => (
              <Chip key={s} selected={filter === s} onClick={() => setFilter(s)} icon={<Star className="size-3.5" fill="currentColor" strokeWidth={0} aria-hidden />}>
                {s}
              </Chip>
            ))}
          </div>
          {shown.length ? (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {shown.map((r, i) => (
                <ReviewCard key={`${r.name}-${r.date}-${i}`} review={r} />
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                icon={<MessageSquareText aria-hidden />}
                title={`No ${filter}-star reviews yet`}
                body="Be the first to share a review with this rating."
                action={
                  <Button variant="rose" onClick={() => document.getElementById('write')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                    Write a review
                  </Button>
                }
              />
            </div>
          )}
        </section>
      </div>
    </>
  )
}
