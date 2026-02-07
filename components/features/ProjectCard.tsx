'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'

interface ProjectCardProps {
    id: string
    title: string
    tagline: string
    category: string[]
    technologies: string[]
    thumbnail: string
    onClick?: () => void
}

export default function ProjectCard({
    id,
    title,
    tagline,
    category,
    technologies,
    thumbnail,
    onClick,
}: ProjectCardProps) {
    return (
        <motion.div
            className="bg-primary-cardBg border border-accent-cyan/20 rounded-xl overflow-hidden hover:border-accent-cyan/40 hover:shadow-lg hover:shadow-accent-cyan/20 transition-all duration-300 cursor-pointer group"
            whileHover={{ y: -4 }}
            onClick={onClick}
        >
            {/* Thumbnail */}
            <div className="relative h-48 bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 overflow-hidden">
                {/* Placeholder gradient - replace with actual image later */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30" />

                {/* Category badges overlay */}
                <div className="absolute top-3 left-3 flex gap-2">
                    {category.slice(0, 2).map((cat, idx) => (
                        <span
                            key={idx}
                            className="px-2 py-1 text-xs font-medium bg-primary-navy/80 backdrop-blur-sm text-accent-cyan rounded border border-accent-cyan/30"
                        >
                            {cat}
                        </span>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-xl font-heading font-semibold text-text-heading mb-2 group-hover:text-accent-cyan transition-colors">
                    {title}
                </h3>

                <p className="text-text-secondary text-sm mb-4 line-clamp-2">
                    {tagline}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {technologies.slice(0, 4).map((tech, idx) => (
                        <Badge key={idx} variant="default">
                            {tech}
                        </Badge>
                    ))}
                    {technologies.length > 4 && (
                        <Badge variant="accent">
                            +{technologies.length - 4} more
                        </Badge>
                    )}
                </div>

                {/* View Details Button */}
                <button className="flex items-center gap-2 text-accent-cyan hover:text-accent-purple transition-colors group/btn">
                    <span className="text-sm font-medium">View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    )
}
