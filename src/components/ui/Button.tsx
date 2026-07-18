import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center gap-2 px-6 py-3 rounded-none ' +
  'font-medium tracking-wide transition-all duration-[420ms] ease-[var(--ease-carve)] ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-[var(--millet-gold)]'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--ochre-red)] text-[var(--clay)] shadow-[var(--carve-inset)] ' +
    'hover:shadow-[var(--relief-raise)] hover:-translate-y-[2px]',
  secondary:
    'bg-[var(--wood)] text-[var(--clay)] shadow-[var(--carve-inset)] ' +
    'hover:bg-[var(--wood-warm)] hover:shadow-[var(--relief-raise)] hover:-translate-y-[2px]',
  ghost:
    'bg-transparent text-[var(--clay-dim)] underline decoration-dotted underline-offset-4 ' +
    'hover:text-[var(--clay)] hover:decoration-solid',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  children: ReactNode
}

export function Button({ variant = 'secondary', children, className = '', ...props }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

type ExternalLinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  children: ReactNode
}

export function ExternalLinkButton({ variant = 'ghost', children, className = '', ...props }: ExternalLinkButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  )
}

type RouterLinkButtonProps = LinkProps & {
  variant?: ButtonVariant
  children: ReactNode
}

export function RouterLinkButton({ variant = 'secondary', children, className = '', ...props }: RouterLinkButtonProps) {
  return (
    <Link className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Link>
  )
}
