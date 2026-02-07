'use client'

import { useState } from 'react'

interface LazyImageProps {
    src: string
    alt: string
    className?: string
    placeholderClassName?: string
}

export default function LazyImage({
    src,
    alt,
    className = '',
    placeholderClassName = '',
}: LazyImageProps) {
    const [isLoaded, setIsLoaded] = useState(false)
    const [hasError, setHasError] = useState(false)

    // For now, using gradient placeholders
    // When real images are added, this will lazy load them
    return (
        <div className={`relative overflow-hidden ${className}`}>
            {/* Placeholder */}
            {!isLoaded && !hasError && (
                <div
                    className={`absolute inset-0 bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 ${placeholderClassName}`}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30 animate-pulse" />
                </div>
            )}

            {/* For now, show gradient placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30" />
        </div>
    )
}
