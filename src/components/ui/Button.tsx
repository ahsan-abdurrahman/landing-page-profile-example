import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from 'react'
import { ArrowRight } from 'lucide-react'
import styles from './Button.module.css'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'onDark'
  | 'outlineOnDark'
  | 'ghost'

type CommonProps = {
  variant?: ButtonVariant
  withArrow?: boolean
  fullWidth?: boolean
  children: ReactNode
  className?: string
}

type ButtonLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

function getClassName(
  variant: ButtonVariant,
  fullWidth: boolean,
  className?: string,
) {
  return [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
}

export function ButtonLink({
  variant = 'primary',
  withArrow = false,
  fullWidth = false,
  className,
  children,
  ...anchorProps
}: ButtonLinkProps) {
  return (
    <a
      className={getClassName(variant, fullWidth, className)}
      {...anchorProps}
    >
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight className={styles.icon} size={18} strokeWidth={2} aria-hidden="true" />
      ) : null}
    </a>
  )
}

export function Button({
  variant = 'primary',
  withArrow = false,
  fullWidth = false,
  className,
  children,
  type = 'button',
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      className={getClassName(variant, fullWidth, className)}
      type={type}
      {...buttonProps}
    >
      <span>{children}</span>
      {withArrow ? (
        <ArrowRight className={styles.icon} size={18} strokeWidth={2} aria-hidden="true" />
      ) : null}
    </button>
  )
}
