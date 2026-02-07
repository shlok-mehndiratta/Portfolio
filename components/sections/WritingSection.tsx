'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { PenTool, Sparkles } from 'lucide-react'
import { writing } from '@/lib/content'
import SectionHeader from '@/components/ui/SectionHeader'
import BlogCard from '@/components/features/BlogCard'
import Modal from '@/components/ui/Modal'
import BlogModal from '@/components/features/BlogModal'

// Define types
interface BlogPost {
    id: string
    title: string
    publishDate: string
    readTime: string
    category: string[]
    excerpt: string
    content: string
    tags: string[]
    thumbnail: string
    featured?: boolean
}

interface UpcomingContent {
    message: string
    topics?: string[]
}

interface BookReviews {
    hidden: boolean
    sectionName: string
    sectionDescription: string
    reviews: any[]
}

interface WritingData {
    blogPosts: BlogPost[]
    bookReviews?: BookReviews
    upcomingContent?: UpcomingContent
}

export default function WritingSection() {
    const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
    const writingData = writing as WritingData

    const handlePostClick = (postId: string) => {
        const post = writingData.blogPosts.find(p => p.id === postId)
        if (post) {
            setSelectedPost(post)
        }
    }

    return (
        <>
            <section
                id="writing"
                className="min-h-screen bg-primary-navy py-20 lg:py-32"
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    {/* Section Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <SectionHeader
                            title="Writing & Reflections"
                            subtitle="Thoughts on systems, learning, and building things"
                            icon={<PenTool className="w-10 h-10" />}
                        />
                    </motion.div>

                    {/* Blog Posts Subsection */}
                    <div className="mb-16">
                        {/* Subsection Header */}
                        <motion.div
                            className="flex items-center gap-3 mb-8"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <PenTool className="w-6 h-6 text-accent-cyan" />
                            <h3 className="text-2xl font-heading font-semibold text-text-heading">
                                Technical Posts
                            </h3>
                        </motion.div>

                        {/* Featured Blog Post */}
                        {writingData.blogPosts.length > 0 && (
                            <div className="mb-12">
                                {writingData.blogPosts
                                    .filter(post => post.featured)
                                    .map(post => (
                                        <BlogCard
                                            key={post.id}
                                            id={post.id}
                                            title={post.title}
                                            publishDate={post.publishDate}
                                            readTime={post.readTime}
                                            category={post.category}
                                            excerpt={post.excerpt}
                                            thumbnail={post.thumbnail}
                                            tags={post.tags}
                                            featured={true}
                                            onClick={() => handlePostClick(post.id)}
                                        />
                                    ))}
                            </div>
                        )}

                        {/* More Posts Grid (if any non-featured posts exist) */}
                        {writingData.blogPosts.filter(p => !p.featured).length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {writingData.blogPosts
                                    .filter(post => !post.featured)
                                    .map(post => (
                                        <BlogCard
                                            key={post.id}
                                            id={post.id}
                                            title={post.title}
                                            publishDate={post.publishDate}
                                            readTime={post.readTime}
                                            category={post.category}
                                            excerpt={post.excerpt}
                                            thumbnail={post.thumbnail}
                                            tags={post.tags}
                                            onClick={() => handlePostClick(post.id)}
                                        />
                                    ))}
                            </div>
                        )}
                    </div>

                    {/* More Coming Soon */}
                    {writingData.upcomingContent && (
                        <motion.div
                            className="bg-primary-cardBg border border-accent-purple/20 rounded-xl p-8 text-center"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                        >
                            <Sparkles className="w-8 h-8 text-accent-purple mx-auto mb-4" />
                            <h4 className="text-xl font-heading font-semibold text-text-heading mb-3">
                                More Coming Soon
                            </h4>
                            <p className="text-text-secondary mb-4">
                                {writingData.upcomingContent.message}
                            </p>

                            {writingData.upcomingContent.topics && (
                                <div className="flex flex-wrap justify-center gap-3">
                                    {writingData.upcomingContent.topics.map((topic, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 rounded-md text-sm bg-accent-purple/10 text-accent-purple border border-accent-purple/30"
                                        >
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* Book Reviews Section - HIDDEN (do not render if hidden: true) */}
                    {writingData.bookReviews && !writingData.bookReviews.hidden && writingData.bookReviews.reviews.length > 0 && (
                        <div className="mt-16">
                            <motion.div
                                className="flex items-center gap-3 mb-8"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="text-2xl font-heading font-semibold text-text-heading">
                                    {writingData.bookReviews.sectionName}
                                </h3>
                            </motion.div>

                            <p className="text-text-secondary mb-8">
                                {writingData.bookReviews.sectionDescription}
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Blog Post Modal */}
            <Modal
                isOpen={!!selectedPost}
                onClose={() => setSelectedPost(null)}
            >
                {selectedPost && <BlogModal post={selectedPost} />}
            </Modal>
        </>
    )
}
