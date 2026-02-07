interface SectionHeaderProps {
    title: string
    subtitle?: string
    icon?: React.ReactNode
}

export default function SectionHeader({
    title,
    subtitle,
    icon
}: SectionHeaderProps) {
    return (
        <div className="mb-16">
            <div className="flex items-center gap-3 mb-2">
                {icon && <span className="text-accent-cyan">{icon}</span>}
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-heading">
                    {title}
                </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full" />
            {subtitle && (
                <p className="mt-4 text-lg text-text-secondary">
                    {subtitle}
                </p>
            )}
        </div>
    )
}
