import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-bold tracking-widest uppercase transition-all duration-300',
          {
            'bg-blue-deep hover:bg-blue-mid text-cream': variant === 'primary',
            'bg-brown-mid hover:bg-brown-soft text-cream': variant === 'secondary',
            'border border-ink/20 hover:border-blue-deep hover:bg-blue-deep hover:text-cream text-ink': variant === 'outline',
            'text-ink hover:text-blue-deep': variant === 'ghost',
          },
          {
            'px-5 py-2 text-xs': size === 'sm',
            'px-7 py-3 text-sm': size === 'md',
            'px-10 py-4 text-sm': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
