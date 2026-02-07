'use client'

import { ReactNode } from 'react'

interface TimelineProps {
    children: ReactNode
}

interface TimelineItemProps {
    children: ReactNode
    isActive?: boolean
    isOdd?: boolean
}

export function Timeline({ children }: TimelineProps) {
    return (
        <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent-cyan/20 transform md:-translate-x-1/2" />

            {/* Timeline Items */}
            <div className="space-y-12">
                {children}
            </div>
        </div>
    )
}

export function TimelineItem({ children, isActive = false, isOdd = false }: TimelineItemProps) {
    return (
        <div className="relative flex items-start">
            {/* Timeline Dot */}
            <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 z-10">
                <div
                    className={`w-4 h-4 rounded-full border-4 transition-all duration-300 ${isActive
                            ? 'bg-accent-cyan border-accent-cyan shadow-lg shadow-accent-cyan/50 animate-pulse'
                            : 'bg-primary-navy border-accent-cyan/60 hover:border-accent-cyan'
                        }`}
                />
            </div>

            {/* Content - Alternates left/right on desktop */}
            <div className={`
        w-full pl-12 md:pl-0 md:w-[calc(50%-2rem)]
        ${isOdd ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8 md:text-right'}
      `}>
                {children}
            </div>
        </div>
    )
}
