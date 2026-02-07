interface BadgeProps {
    children: React.ReactNode
    variant?: 'default' | 'accent' | 'success'
    className?: string
}

export default function Badge({
    children,
    variant = 'default',
    className = ''
}: BadgeProps) {
    const variants = {
        default: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30',
        accent: 'bg-accent-purple/10 text-accent-purple border-accent-purple/30',
        success: 'bg-accent-green/10 text-accent-green border-accent-green/30',
    }

    return (
        <span
            className={`
        inline-flex items-center px-3 py-1 rounded-md text-sm font-medium
        border transition-colors
        ${variants[variant]}
        ${className}
      `}
        >
            {children}
        </span>
    )
}
