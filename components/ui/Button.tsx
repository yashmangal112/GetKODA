'use client'

import { useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'navy'
type ButtonSize = 'sm' | 'md' | 'lg'

interface CommonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  magnetic?: boolean
  className?: string
}

type AsButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type AsAnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

export type ButtonProps = AsButtonProps | AsAnchorProps

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // #1A0600 on #FF5C3A passes WCAG AA (~6.3:1)
  primary:
    'bg-koda-primary text-koda-on-primary hover:bg-koda-primary-hover shadow-koda-glow font-semibold',
  secondary:
    'bg-koda-surface text-koda-text border border-koda-border-strong hover:bg-koda-surface-2 shadow-koda-sm font-medium',
  ghost:
    'bg-transparent text-koda-text border border-transparent hover:bg-koda-surface-2 font-medium',
  navy:
    'bg-koda-device-navy text-koda-on-navy border border-white/15 hover:bg-[#22355c] shadow-koda-md font-semibold',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-sm',
  md: 'min-h-[44px] px-6 py-2.5 text-[15px]',
  lg: 'min-h-[52px] px-7 py-3.5 text-base',
}

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    magnetic = false,
    className = '',
    ...rest
  } = props

  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const reducedMotionRef = useRef<boolean | null>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!magnetic) return
    if (reducedMotionRef.current === null) {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    if (reducedMotionRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8
    setOffset({ x, y })
  }

  const handleMouseLeave = () => {
    if (magnetic) setOffset({ x: 0, y: 0 })
  }

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-full transition-[transform,background-color,border-color,box-shadow] duration-300 ease-koda active:scale-[0.98] select-none cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`

  const style = magnetic
    ? { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }
    : undefined

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a
        href={props.href}
        className={baseClass}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...anchorProps}
      >
        {children}
      </a>
    )
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button
      type={buttonProps.type ?? 'button'}
      className={baseClass}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
