'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'

interface BlogCardProps {
    id: string
    title: string
    publishDate: string
    readTime: string
    category: string[]
    excerpt: string
    thumbnail: string
    tags: string[]
    featured?: boolean
    onClick?: () => void
}

export default function BlogCard({
    id,
    title,
    publishDate,
    readTime,
    category,
    excerpt,
    thumbnail,
    tags,
    featured = false,
    onClick,
}: BlogCardProps) {
    return (
        <motion.div
            className={`
        bg-primary-cardBg border border-accent-cyan/20 rounded-xl overflow-hidden
        hover:border-accent-cyan/40 hover:shadow-lg hover:shadow-accent-cyan/10
        transition-all duration-300 cursor-pointer group
        ${featured ? 'lg:flex lg:gap-6' : ''}
      `}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            onClick={onClick}
        >
            {/* Thumbnail */}
            <div className={`
        relative bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 overflow-hidden
        ${featured ? 'lg:w-2/5 h-64 lg:h-auto' : 'h-48'}
      `}>
                {/* Placeholder gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30" />

                {/* Category badges overlay */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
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
            <div className={`p-6 ${featured ? 'lg:w-3/5 flex flex-col' : ''}`}>
                {/* Title */}
                <h3 className={`
          font-heading font-semibold text-text-heading mb-3 group-hover:text-accent-cyan transition-colors
          ${featured ? 'text-2xl lg:text-3xl' : 'text-xl'}
        `}>
                    {title}
                </h3>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary mb-4">
                    <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{publishDate}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{readTime}</span>
                    </div>
                </div>

                {/* Excerpt */}
                <p className={`
          text-text-primary leading-relaxed mb-4
          ${featured ? 'text-base flex-grow' : 'text-sm line-clamp-3'}
        `}>
                    {excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {tags.slice(0, featured ? 5 : 3).map((tag, idx) => (
                        <Badge key={idx} variant="default">
                            {tag}
                        </Badge>
                    ))}
                </div>

                {/* Read More Button */}
                <button className="flex items-center gap-2 text-accent-cyan hover:text-accent-purple transition-colors group/btn mt-auto">
                    <span className={`font-medium ${featured ? 'text-base' : 'text-sm'}`}>
                        Read Full Post
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    )
}
