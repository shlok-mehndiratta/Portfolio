'use client'

import { Calendar, Clock, Tag } from 'lucide-react'
import Badge from '@/components/ui/Badge'

interface BlogPost {
    id: string
    title: string
    publishDate: string
    readTime: string
    category: string[]
    content: string
    tags: string[]
    thumbnail: string
}

interface BlogModalProps {
    post: BlogPost
}

export default function BlogModal({ post }: BlogModalProps) {
    return (
        <div className="space-y-6">
            {/* Hero Image */}
            <div className="relative h-64 lg:h-80 rounded-xl overflow-hidden bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30" />
            </div>

            {/* Title */}
            <div>
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-heading mb-4">
                    {post.title}
                </h2>

                {/* Metadata */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary mb-4">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{post.publishDate}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                    </div>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {post.category.map((cat, idx) => (
                        <span
                            key={idx}
                            className="px-3 py-1 rounded-md text-sm font-medium bg-accent-purple/10 text-accent-purple border border-accent-purple/30"
                        >
                            {cat}
                        </span>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="prose prose-invert prose-lg max-w-none">
                {post.content.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-text-primary leading-relaxed mb-4">
                        {paragraph}
                    </p>
                ))}
            </div>

            {/* Tags */}
            <div className="pt-6 border-t border-accent-cyan/20">
                <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-accent-cyan" />
                    <span className="text-sm font-semibold text-text-heading">Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, idx) => (
                        <Badge key={idx} variant="default">
                            {tag}
                        </Badge>
                    ))}
                </div>
            </div>
        </div>
    )
}
