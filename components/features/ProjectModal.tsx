'use client'

import { ExternalLink, Github, FileText } from 'lucide-react'
import Link from 'next/link'
import Badge from '@/components/ui/Badge'

interface SubProject {
    name: string
    description: string
    technologies: string[]
    learnings: string
}

interface ProjectModalProps {
    project: {
        id: string
        title: string
        tagline: string
        category: string[]
        technologies: string[]
        overview?: string
        problem?: string
        solution?: string
        isParentProject?: boolean
        subProjects?: SubProject[]
        technicalImplementation?: {
            architecture?: string
            keyComponents?: string[]
            challenges?: string[]
        }
        results?: {
            metrics?: string[]
            impact?: string
        }
        links?: {
            demo?: string
            github?: string
            documentation?: string
            blogPost?: string
        }
        duration?: string
        teamSize?: string
        context?: string
    }
}

export default function ProjectModal({ project }: ProjectModalProps) {
    const isCS50 = project.isParentProject && project.subProjects

    return (
        <div className="space-y-8">
            {/* Hero Image */}
            <div className="relative h-64 lg:h-80 rounded-xl overflow-hidden bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/30 to-accent-purple/30" />
            </div>

            {/* Title & Categories */}
            <div>
                <h2 className="text-3xl lg:text-4xl font-heading font-bold text-text-heading mb-3">
                    {project.title}
                </h2>
                <p className="text-lg text-text-secondary mb-4">
                    {project.tagline}
                </p>
                <div className="flex flex-wrap gap-2">
                    {project.category.map((cat: string, idx: number) => (
                        <span
                            key={idx}
                            className="px-3 py-1 rounded-md text-sm font-medium bg-accent-purple/10 text-accent-purple border border-accent-purple/30"
                        >
                            {cat}
                        </span>
                    ))}
                </div>
            </div>

            {/* Overview */}
            {project.overview && (
                <div>
                    <h3 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                        <span className="text-accent-cyan">📋</span>
                        Overview
                    </h3>
                    <p className="text-text-primary leading-relaxed">
                        {project.overview}
                    </p>
                </div>
            )}

            {/* Problem (if exists) */}
            {project.problem && (
                <div>
                    <h3 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                        <span className="text-accent-cyan">🎯</span>
                        Problem & Motivation
                    </h3>
                    <p className="text-text-primary leading-relaxed">
                        {project.problem}
                    </p>
                </div>
            )}

            {/* Solution (if exists) */}
            {project.solution && (
                <div>
                    <h3 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                        <span className="text-accent-cyan">💡</span>
                        Solution
                    </h3>
                    <p className="text-text-primary leading-relaxed">
                        {project.solution}
                    </p>
                </div>
            )}

            {/* Technical Implementation */}
            {project.technicalImplementation && (
                <div>
                    <h3 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                        <span className="text-accent-cyan">⚙️</span>
                        Technical Implementation
                    </h3>

                    {project.technicalImplementation.architecture && (
                        <div className="mb-4">
                            <h4 className="text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wide">
                                Architecture
                            </h4>
                            <p className="text-text-primary leading-relaxed">
                                {project.technicalImplementation.architecture}
                            </p>
                        </div>
                    )}

                    {project.technicalImplementation.keyComponents && (
                        <div className="mb-4">
                            <h4 className="text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wide">
                                Key Components
                            </h4>
                            <ul className="space-y-2">
                                {project.technicalImplementation.keyComponents.map((component: string, idx: number) => (
                                    <li key={idx} className="flex items-start gap-3 text-text-primary">
                                        <span className="text-accent-cyan mt-1">•</span>
                                        <span>{component}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {project.technicalImplementation.challenges && (
                        <div>
                            <h4 className="text-sm font-semibold text-text-secondary mb-2 uppercase tracking-wide">
                                Challenges & Solutions
                            </h4>
                            <ul className="space-y-2">
                                {project.technicalImplementation.challenges.map((challenge: string, idx: number) => (
                                    <li key={idx} className="flex items-start gap-3 text-text-primary">
                                        <span className="text-accent-cyan mt-1">•</span>
                                        <span>{challenge}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}

            {/* Results & Impact */}
            {project.results && (
                <div>
                    <h3 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                        <span className="text-accent-cyan">📊</span>
                        Results & Impact
                    </h3>

                    {project.results.metrics && project.results.metrics.length > 0 && (
                        <div className="mb-4">
                            <ul className="space-y-2">
                                {project.results.metrics.map((metric: string, idx: number) => (
                                    <li key={idx} className="flex items-start gap-3 text-text-primary">
                                        <span className="text-accent-green mt-1">✓</span>
                                        <span>{metric}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {project.results.impact && (
                        <p className="text-text-primary leading-relaxed">
                            {project.results.impact}
                        </p>
                    )}
                </div>
            )}

            {/* Technologies */}
            <div>
                <h3 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                    <span className="text-accent-cyan">🛠️</span>
                    Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech: string, idx: number) => (
                        <Badge key={idx} variant="default">
                            {tech}
                        </Badge>
                    ))}
                </div>
            </div>

            {/* CS50 Sub-Projects (Special Section) */}
            {isCS50 && project.subProjects && (
                <div>
                    <h3 className="text-xl font-heading font-semibold text-text-heading mb-3 flex items-center gap-2">
                        <span className="text-accent-cyan">📚</span>
                        Five Progressive Projects
                    </h3>
                    <div className="space-y-4">
                        {project.subProjects.map((subProject: SubProject, idx: number) => (
                            <div
                                key={idx}
                                className="bg-primary-cardBg border border-accent-cyan/20 rounded-lg p-4 hover:border-accent-cyan/40 transition-colors"
                            >
                                <div className="flex items-start justify-between gap-4 mb-2">
                                    <h4 className="text-lg font-heading font-semibold text-text-heading">
                                        {idx + 1}. {subProject.name}
                                    </h4>
                                    <div className="flex flex-wrap gap-1">
                                        {subProject.technologies.slice(0, 2).map((tech: string, techIdx: number) => (
                                            <span
                                                key={techIdx}
                                                className="px-2 py-1 text-xs rounded bg-accent-cyan/10 text-accent-cyan"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <p className="text-sm text-text-secondary mb-2">
                                    {subProject.description}
                                </p>
                                <p className="text-sm text-text-primary italic border-l-2 border-accent-cyan/30 pl-3">
                                    Key Learning: {subProject.learnings}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Links */}
            {project.links && (
                <div className="pt-6 border-t border-accent-cyan/20">
                    <div className="flex flex-wrap gap-3">
                        {project.links.demo && (
                            <Link
                                href={project.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-cyan/30 hover:scale-105 transition-all duration-300"
                            >
                                <ExternalLink className="w-4 h-4" />
                                Live Demo
                            </Link>
                        )}

                        {project.links.github && (
                            <Link
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-accent-cyan text-accent-cyan font-semibold hover:bg-accent-cyan/10 hover:scale-105 transition-all duration-300"
                            >
                                <Github className="w-4 h-4" />
                                View Code
                            </Link>
                        )}

                        {project.links.documentation && (
                            <Link
                                href={project.links.documentation}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-accent-cyan text-accent-cyan font-semibold hover:bg-accent-cyan/10 hover:scale-105 transition-all duration-300"
                            >
                                <FileText className="w-4 h-4" />
                                Documentation
                            </Link>
                        )}

                        {project.links.blogPost && (
                            <Link
                                href={project.links.blogPost}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-accent-purple text-accent-purple font-semibold hover:bg-accent-purple/10 hover:scale-105 transition-all duration-300"
                            >
                                <FileText className="w-4 h-4" />
                                Read Blog Post
                            </Link>
                        )}
                    </div>
                </div>
            )}

            {/* Project Meta */}
            {(project.duration || project.teamSize || project.context) && (
                <div className="pt-6 border-t border-accent-cyan/20 flex flex-wrap gap-6 text-sm text-text-secondary">
                    {project.duration && (
                        <div>
                            <span className="font-semibold text-text-heading">Duration: </span>
                            {project.duration}
                        </div>
                    )}
                    {project.teamSize && (
                        <div>
                            <span className="font-semibold text-text-heading">Team: </span>
                            {project.teamSize}
                        </div>
                    )}
                    {project.context && (
                        <div>
                            <span className="font-semibold text-text-heading">Context: </span>
                            {project.context}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
