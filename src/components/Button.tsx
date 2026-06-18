'use client'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  disabled?: boolean
  href?: string
  target?: string
  rel?: string
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  href,
  target,
  rel,
}: ButtonProps) {
  const baseClass =
    'font-display font-bold text-transform uppercase tracking-widest border-0 transition-opacity duration-150 ease-in-out disabled:opacity-50'

  const variants = {
    primary:
      'bg-mc-white text-mc-black hover:opacity-85 active:opacity-70',
    secondary:
      'bg-mc-surface border border-mc-white text-mc-white hover:bg-mc-white hover:text-mc-black',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-10 py-3 text-lg',
    lg: 'px-16 py-4 text-xl',
  }

  const className = `${baseClass} ${variants[variant]} ${sizes[size]}`

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={className}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  )
}
