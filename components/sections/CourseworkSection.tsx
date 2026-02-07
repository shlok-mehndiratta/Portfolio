'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, ExternalLink } from 'lucide-react'
import Link from 'next/link'
import { coursework, certifications } from '@/lib/content'
import SectionHeader from '@/components/ui/SectionHeader'
import CourseCard from '@/components/features/CourseCard'

// Define types
interface Course {
    title: string
    code: string
    professor: string
    semester: string
    description: string
    keyTopics: string[]
    relevance: string
    grade?: string
}

interface Certification {
    title: string
    issuingOrganization: string
    collaboration?: string
    issueDate: string
    credentialId: string
    description: string
    keyTopics?: string[]
    relevance?: string
    credentialUrl?: string
    certificateImage?: string
}

export default function CourseworkSection() {
    const courseList = coursework as Course[]
    const certList = certifications as Certification[]

    return (
        <section
            id="education"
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
                        title="Education"
                        subtitle="Academic foundation in mathematics, control systems, and computer science"
                        icon={<GraduationCap className="w-10 h-10" />}
                    />
                </motion.div>

                {/* Coursework Subsection */}
                <div className="mb-20">
                    {/* Coursework Header */}
                    <motion.div
                        className="flex items-center gap-3 mb-8"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <GraduationCap className="w-6 h-6 text-accent-cyan" />
                        <h3 className="text-2xl font-heading font-semibold text-text-heading">
                            Key Coursework
                        </h3>
                        <span className="text-sm text-text-tertiary">
                            ({courseList.length} courses)
                        </span>
                    </motion.div>

                    {/* Coursework Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {courseList.map((course) => (
                            <CourseCard
                                key={course.code}
                                title={course.title}
                                code={course.code}
                                professor={course.professor}
                                semester={course.semester}
                                description={course.description}
                                keyTopics={course.keyTopics}
                                relevance={course.relevance}
                                grade={course.grade}
                            />
                        ))}
                    </div>
                </div>

                {/* Certifications Subsection */}
                {certList.length > 0 && (
                    <div>
                        {/* Certifications Header */}
                        <motion.div
                            className="flex items-center gap-3 mb-8"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <Award className="w-6 h-6 text-accent-cyan" />
                            <h3 className="text-2xl font-heading font-semibold text-text-heading">
                                Certifications
                            </h3>
                        </motion.div>

                        {/* Certifications List */}
                        <div className="space-y-6">
                            {certList.map((cert, index) => (
                                <motion.div
                                    key={cert.credentialId}
                                    className="bg-primary-cardBg border border-accent-cyan/20 rounded-xl p-8 hover:border-accent-cyan/40 hover:shadow-lg hover:shadow-accent-cyan/10 transition-all duration-300"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    {/* Header */}
                                    <div className="flex items-start justify-between gap-6 mb-6">
                                        <div className="flex-1">
                                            {/* Title */}
                                            <h4 className="text-2xl font-heading font-semibold text-text-heading mb-2">
                                                {cert.title}
                                            </h4>

                                            {/* Organization */}
                                            <p className="text-text-primary font-medium mb-1">
                                                {cert.issuingOrganization}
                                            </p>

                                            {/* Collaboration */}
                                            {cert.collaboration && (
                                                <p className="text-sm text-text-secondary mb-3">
                                                    {cert.collaboration}
                                                </p>
                                            )}

                                            {/* Issue Date & Credential */}
                                            <div className="flex flex-wrap items-center gap-3 text-sm">
                                                <span className="px-3 py-1 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/30">
                                                    {cert.issueDate}
                                                </span>
                                                <span className="text-text-tertiary">•</span>
                                                <span className="font-mono text-accent-cyan">
                                                    {cert.credentialId}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Certificate Image Placeholder */}
                                        {cert.certificateImage && (
                                            <div className="hidden md:flex w-24 h-24 rounded-lg bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex-shrink-0 items-center justify-center">
                                                <Award className="w-10 h-10 text-accent-cyan/50" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Description */}
                                    <p className="text-text-primary leading-relaxed mb-6">
                                        {cert.description}
                                    </p>

                                    {/* Key Topics */}
                                    {cert.keyTopics && cert.keyTopics.length > 0 && (
                                        <div className="mb-6">
                                            <h5 className="text-sm font-semibold text-text-secondary uppercase tracking-wide mb-3">
                                                Key Topics Covered
                                            </h5>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                {cert.keyTopics.map((topic, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="flex items-start gap-2 text-sm text-text-primary"
                                                    >
                                                        <span className="text-accent-cyan mt-0.5">✓</span>
                                                        <span>{topic}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Relevance */}
                                    {cert.relevance && (
                                        <div className="p-4 rounded-lg bg-accent-purple/5 border-l-2 border-accent-purple mb-6">
                                            <p className="text-sm text-text-primary leading-relaxed">
                                                <span className="font-semibold text-accent-purple">Relevance:</span>{' '}
                                                {cert.relevance}
                                            </p>
                                        </div>
                                    )}

                                    {/* Credential URL */}
                                    {cert.credentialUrl && (
                                        <Link
                                            href={cert.credentialUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-cyan/30 hover:scale-105 transition-all duration-300"
                                        >
                                            <Award className="w-4 h-4" />
                                            View Credential
                                            <ExternalLink className="w-4 h-4" />
                                        </Link>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}
