import { cx } from '../../lib/cx'

type ButtonVariant = 'primary' | 'ghost'
type ButtonSize = 'default' | 'small'

type ButtonClassOptions = {
  variant?: ButtonVariant
  size?: ButtonSize
  full?: boolean
  iconOnly?: boolean
}

const base =
  'inline-flex min-h-[2.9rem] items-center justify-center gap-[0.6rem] rounded-full px-[1.15rem] py-[0.72rem] text-center text-sm font-[650] leading-none tracking-[0.01em] transition-[background-color,border-color,color,transform] duration-200 ease-out hover:-translate-y-px active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 motion-reduce:hover:translate-y-0'

const variants: Record<ButtonVariant, string> = {
  primary:
    'border border-transparent bg-highlight text-bg hover:border-transparent hover:bg-text hover:text-bg',
  ghost:
    'border border-line-strong bg-transparent text-text hover:border-accent hover:bg-surface-strong',
}

const sizes: Record<ButtonSize, string> = {
  default: '',
  small: 'min-h-[2.35rem] px-[0.85rem] py-[0.55rem] text-xs',
}

export function buttonClass({
  variant = 'ghost',
  size = 'default',
  full = false,
  iconOnly = false,
}: ButtonClassOptions = {}): string {
  return cx(
    base,
    variants[variant],
    sizes[size],
    full && 'w-full',
    iconOnly && 'w-[2.9rem] px-0',
  )
}
