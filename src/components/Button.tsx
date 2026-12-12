import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/hooks'

type ButtonVariant = 'candy' | 'rose' | 'outline' | 'outline-light'
type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'round relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)] active:translate-y-px active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45'

const variants: Record<ButtonVariant, string> = {
  candy: 'bg-candy text-ink hover:bg-candy-2 hover:shadow-[0_10px_24px_-10px_rgb(255_179_217/0.95)] active:bg-[#ff99cc]',
  rose: 'bg-rose text-white hover:bg-rose-2 active:bg-berry-2',
  outline: 'border-[1.5px] border-rose text-rose hover:bg-rose hover:text-white active:bg-berry-2 active:text-white',
  'outline-light': 'on-dark border-[1.5px] border-white/85 text-white hover:bg-white hover:text-berry active:bg-white/85 active:text-berry',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[14px]',
  md: 'h-12 px-6 text-[15px]',
  lg: 'h-14 px-8 text-[17px]',
}

function buttonClass(variant: ButtonVariant = 'candy', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; iconRight?: ReactNode }

export function Button({
  variant = 'candy',
  size = 'md',
  loading = false,
  iconRight,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      <span>{children}</span>
      {!loading && iconRight}
    </button>
  )
}

export function ButtonLink({ variant = 'candy', size = 'md', iconRight, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      <span>{children}</span>
      {iconRight}
    </Link>
  )
}

type IconTone = 'card' | 'outline-light'
const tones: Record<IconTone, string> = {
  card: 'bg-card text-ink hover:bg-card-2',
  'outline-light': 'on-dark border-[1.5px] border-white/70 text-white hover:bg-white hover:text-berry',
}

/** Round icon-only button. Always pass an aria-label. */
export function IconButton({
  className,
  tone = 'outline-light',
  size = 'md',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: IconTone; size?: 'sm' | 'md' | 'lg'; 'aria-label': string }) {
  return (
    <button
      type="button"
      className={cx(
        'round inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform,border-color] duration-[var(--duration-fast)] active:scale-90 disabled:pointer-events-none disabled:opacity-40',
        size === 'sm' && 'size-10 [&_svg]:size-4',
        size === 'md' && 'size-11 [&_svg]:size-[18px]',
        size === 'lg' && 'size-12 [&_svg]:size-5',
        tones[tone],
        className,
      )}
      {...rest}
    />
  )
}
