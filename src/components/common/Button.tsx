import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import Spinner from './Spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                className={cn(
                    'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
                    {
                        'bg-teal text-white hover:bg-teal/90 focus:ring-teal': variant === 'primary',
                        'bg-navy text-white hover:bg-navy/90 focus:ring-navy': variant === 'secondary',
                        'border-2 border-gray-200 bg-transparent hover:bg-gray-50 focus:ring-gray-200': variant === 'outline',
                        'bg-transparent hover:bg-gray-100 focus:ring-gray-200': variant === 'ghost',
                        'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500': variant === 'danger',
                        'px-3 py-1.5 text-sm': size === 'sm',
                        'px-4 py-2 text-base': size === 'md',
                        'px-6 py-3 text-lg': size === 'lg',
                        'opacity-50 cursor-not-allowed': disabled || isLoading,
                    },
                    className
                )}
                {...props}
            >
                {isLoading && <Spinner className="mr-2 h-4 w-4" />}
                {children}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
