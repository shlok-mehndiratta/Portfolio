'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, BookOpen } from 'lucide-react'

interface CourseCardProps {
    title: string
    code: string
    professor: string
    semester: string
    description: string
    keyTopics: string[]
    relevance: string
    grade?: string
}

export default function CourseCard({
    title,
    code,
    professor,
    semester,
    description,
    keyTopics,
    relevance,
    grade,
}: CourseCardProps) {
    const [isExpanded, setIsExpanded] = useState(false)

    return (
        <motion.div
            className="bg-primary-cardBg border border-accent-cyan/20 rounded-xl p-6 hover:border-accent-cyan/40 hover:shadow-lg hover:shadow-accent-cyan/10 transition-all duration-300 h-full flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
        >
            {/* Header */}
            <div className="mb-4">
                {/* Title & Code */}
                <h4 className="text-lg font-heading font-semibold text-text-heading mb-1">
                    {title}
                </h4>
                <p className="text-sm text-accent-cyan font-mono mb-2">
                    {code}
                </p>

                {/* Professor & Semester */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
                    <span>{professor}</span>
                    <span>•</span>
                    <span className="px-2 py-0.5 rounded bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30">
                        {semester}
                    </span>
                    {grade && (
                        <>
                            <span>•</span>
                            <span className="font-semibold text-accent-green">{grade}</span>
                        </>
                    )}
                </div>
            </div>

            {/* Description */}
            <p className="text-sm text-text-primary leading-relaxed mb-4 flex-grow">
                {description}
            </p>

            {/* Expandable Section */}
            <div className="mt-auto">
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 text-sm text-accent-cyan hover:text-accent-purple transition-colors mb-2"
                >
                    <BookOpen className="w-4 h-4" />
                    <span>Key Topics & Relevance</span>
                    {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                    ) : (
                        <ChevronDown className="w-4 h-4" />
                    )}
                </button>

                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            {/* Key Topics */}
                            <div className="mb-3 pt-2 border-t border-accent-cyan/10">
                                <h5 className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                                    Key Topics
                                </h5>
                                <ul className="space-y-1">
                                    {keyTopics.map((topic, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-start gap-2 text-sm text-text-primary"
                                        >
                                            <span className="text-accent-cyan mt-0.5">•</span>
                                            <span>{topic}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Relevance */}
                            <div className="p-3 rounded-lg bg-accent-purple/5 border-l-2 border-accent-purple">
                                <h5 className="text-xs font-semibold text-accent-purple uppercase tracking-wide mb-1">
                                    Relevance
                                </h5>
                                <p className="text-sm text-text-primary leading-relaxed">
                                    {relevance}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}
