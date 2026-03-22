import React from 'react'

type ButtonVariant = 'primary' | 'outline'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: React.ReactNode
  className?: string
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-blue text-white hover:bg-blue/90 focus:ring-blue focus:ring-offset-bg-primary',
  outline:
    'border border-hr/70 text-text-primary hover:border-blue hover:text-blue focus:ring-blue focus:ring-offset-bg-primary',
}

const baseStyles =
  'rounded-xl px-8 py-3.5 text-base font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer'

const Button = ({
  variant = 'primary',
  children,
  className = '',
  ...props
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={`${baseStyles} ${variantStyles[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
