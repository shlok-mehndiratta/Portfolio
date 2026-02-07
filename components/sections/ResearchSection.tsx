'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Microscope, Code } from 'lucide-react'
import Link from 'next/link'
import { research, projects } from '@/lib/content'
import SectionHeader from '@/components/ui/SectionHeader'
import Badge from '@/components/ui/Badge'
import ProjectCard from '@/components/features/ProjectCard'
import Modal from '@/components/ui/Modal'
import ProjectModal from '@/components/features/ProjectModal'

// Define project type
interface Project {
    id: string
    title: string
    tagline: string
    category: string[]
    technologies: string[]
    thumbnail: string
    overview?: string
    problem?: string
    solution?: string
    isParentProject?: boolean
    subProjects?: unknown[]
    technicalImplementation?: unknown
    results?: unknown
    links?: unknown
}

export default function ResearchSection() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)
    const cs50Project = (projects as Project[]).find((p) => p.id === 'cs50-web-fullstack')

    const handleProjectClick = (projectId: string) => {
        const project = (projects as Project[]).find((p) => p.id === projectId)
        if (project) {
            setSelectedProject(project)
        }
    }

    return (
        <>
            <section
                id="research"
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
                            title="Research & Featured Work"
                            subtitle="Exploring autonomous systems through hands-on research and development"
                            icon={<Microscope className="w-10 h-10" />}
                        />
                    </motion.div>

                    {/* Current Research Label */}
                    <motion.div
                        className="mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-heading font-semibold text-text-heading flex items-center gap-2">
                            <Microscope className="w-6 h-6 text-accent-cyan" />
                            Current Research
                        </h3>
                    </motion.div>

                    {/* Research Card */}
                    <motion.div
                        className="bg-primary-cardBg border border-accent-cyan/20 rounded-2xl p-8 lg:p-10 mb-16 hover:border-accent-cyan/40 transition-all duration-300"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        {/* Hero Image Placeholder */}
                        <div className="relative h-64 lg:h-80 rounded-xl overflow-hidden mb-8 bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20">
                            <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30" />
                        </div>

                        {/* Research Title & Meta */}
                        <div className="mb-6">
                            <h3 className="text-3xl lg:text-4xl font-heading font-bold text-text-heading mb-3">
                                {research.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-3 text-text-secondary text-sm">
                                <span>{research.lab}</span>
                                <span>•</span>
                                <span>{research.advisor}</span>
                                <span>•</span>
                                <span className="text-accent-cyan">{research.duration}</span>
                            </div>
                        </div>

                        {/* Problem Section */}
                        <div className="mb-6">
                            <h4 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                                <span className="text-accent-cyan">📌</span>
                                Problem & Motivation
                            </h4>
                            <p className="text-text-primary leading-relaxed">
                                {research.problem}
                            </p>
                        </div>

                        {/* Your Role Section */}
                        <div className="mb-6">
                            <h4 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                                <span className="text-accent-cyan">🔬</span>
                                My Role & Contributions
                            </h4>
                            <ul className="space-y-2">
                                {research.yourRole.map((role, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-text-primary">
                                        <span className="text-accent-cyan mt-1">•</span>
                                        <span>{role}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Progress & Findings Section */}
                        <div className="mb-6">
                            <h4 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                                <span className="text-accent-cyan">💡</span>
                                Progress & Findings
                            </h4>
                            <ul className="space-y-2">
                                {research.progressAndFindings.map((finding, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-text-primary">
                                        <span className="text-accent-cyan mt-1">•</span>
                                        <span>{finding}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Technologies Section */}
                        <div className="mb-6">
                            <h4 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                                <span className="text-accent-cyan">🛠️</span>
                                Technologies & Methods
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {research.technologies.map((tech, idx) => (
                                    <Badge key={idx} variant="default">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        {/* Impact Section */}
                        <div className="mb-6">
                            <h4 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                                <span className="text-accent-cyan">📊</span>
                                Expected Impact
                            </h4>
                            <p className="text-text-primary leading-relaxed">
                                {research.impact}
                            </p>
                        </div>

                        {/* Links Section */}
                        {research.resources.documentation && (
                            <div className="pt-6 border-t border-accent-cyan/20">
                                <Link
                                    href={research.resources.documentation}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-cyan/30 hover:scale-105 transition-all duration-300"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    View Documentation
                                </Link>
                            </div>
                        )}
                    </motion.div>

                    {/* Featured Project Label */}
                    <motion.div
                        className="mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="text-2xl font-heading font-semibold text-text-heading flex items-center gap-2">
                            <Code className="w-6 h-6 text-accent-cyan" />
                            Featured Project
                        </h3>
                    </motion.div>

                    {/* CS50 Featured Project Card */}
                    {cs50Project && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            viewport={{ once: true }}
                            className="max-w-2xl"
                        >
                            <ProjectCard
                                id={cs50Project.id}
                                title={cs50Project.title}
                                tagline={cs50Project.tagline}
                                category={cs50Project.category}
                                technologies={cs50Project.technologies}
                                thumbnail={cs50Project.thumbnail}
                                onClick={() => handleProjectClick(cs50Project.id)}
                            />
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Project Modal */}
            <Modal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            >
                {selectedProject && <ProjectModal project={selectedProject as any} />}
            </Modal>
        </>
    )
}
