import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
}

const Badge = ({ className, variant = 'neutral', children, ...props }: BadgeProps) => {
    return (
        <span
            className={cn(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                {
                    'bg-green-100 text-green-800': variant === 'success',
                    'bg-yellow-100 text-yellow-800': variant === 'warning',
                    'bg-red-100 text-red-800': variant === 'error',
                    'bg-blue-100 text-blue-800': variant === 'info',
                    'bg-gray-100 text-gray-800': variant === 'neutral',
                },
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
};

export default Badge;
