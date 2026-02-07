'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, Briefcase, Target } from 'lucide-react'
import Badge from '@/components/ui/Badge'

interface Experience {
    organization: string
    role: string
    duration: string
    type: string
    current: boolean
    description: string
    responsibilities: string[]
    impact: string
    technologies: string[]
    logo: string
}

interface ExperienceCardProps {
    experience: Experience
    index: number
    isOdd?: boolean
}

export default function ExperienceCard({ experience, index, isOdd = false }: ExperienceCardProps) {
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <motion.div
            className={`
        bg-primary-cardBg border border-accent-cyan/20 rounded-xl p-6
        hover:border-accent-cyan/40 hover:shadow-lg hover:shadow-accent-cyan/10
        transition-all duration-300 cursor-pointer
        ${isOdd ? '' : 'md:text-left'}
      `}
            initial={{ opacity: 0, x: isOdd ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            onClick={() => setIsExpanded(!isExpanded)}
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1 text-left">
                    {/* Role */}
                    <h3 className="text-xl font-heading font-semibold text-text-heading mb-1">
                        {experience.role}
                    </h3>

                    {/* Organization */}
                    <p className="text-text-secondary font-medium mb-2">
                        {experience.organization}
                    </p>

                    {/* Duration & Type */}
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="text-accent-cyan">
                            {experience.duration}
                        </span>
                        <span className="text-text-tertiary">•</span>
                        <span
                            className={`
                px-2 py-1 rounded text-xs font-medium
                ${experience.current
                                    ? 'bg-accent-green/10 text-accent-green border border-accent-green/30'
                                    : 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30'
                                }
              `}
                        >
                            {experience.current ? 'Current' : experience.type}
                        </span>
                    </div>
                </div>

                {/* Expand Icon */}
                <button
                    className="text-accent-cyan hover:text-accent-purple transition-colors"
                    aria-label={isExpanded ? 'Collapse' : 'Expand'}
                >
                    {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                    ) : (
                        <ChevronDown className="w-5 h-5" />
                    )}
                </button>
            </div>

            {/* Description (Always Visible) */}
            <p className="text-text-primary text-sm leading-relaxed mb-4 text-left">
                {experience.description}
            </p>

            {/* Expandable Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-4 overflow-hidden text-left"
                    >
                        {/* Responsibilities */}
                        {experience.responsibilities && experience.responsibilities.length > 0 && (
                            <div>
                                <h4 className="text-sm font-semibold text-text-heading mb-2 flex items-center gap-2">
                                    <Briefcase className="w-4 h-4 text-accent-cyan" />
                                    Key Responsibilities
                                </h4>
                                <ul className="space-y-2">
                                    {experience.responsibilities.map((responsibility, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-3 text-sm text-text-primary"
                                        >
                                            <span className="text-accent-cyan mt-0.5">•</span>
                                            <span>{responsibility}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Impact */}
                        {experience.impact && (
                            <div className="pt-3 border-t border-accent-cyan/10">
                                <h4 className="text-sm font-semibold text-text-heading mb-2 flex items-center gap-2">
                                    <Target className="w-4 h-4 text-accent-cyan" />
                                    Impact
                                </h4>
                                <p className="text-sm text-text-primary leading-relaxed">
                                    {experience.impact}
                                </p>
                            </div>
                        )}

                        {/* Technologies */}
                        {experience.technologies && experience.technologies.length > 0 && (
                            <div className="pt-3 border-t border-accent-cyan/10">
                                <h4 className="text-sm font-semibold text-text-heading mb-2">
                                    Technologies
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {experience.technologies.map((tech, idx) => (
                                        <Badge key={idx} variant="default">
                                            {tech}
                                        </Badge>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Expand Hint */}
            {!isExpanded && (
                <p className="text-xs text-text-tertiary mt-2 text-left">
                    Click to see responsibilities and impact →
                </p>
            )}
        </motion.div>
    )
}
