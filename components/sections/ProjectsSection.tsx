'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Folder, Filter } from 'lucide-react'
import { featuredProjects } from '@/lib/content'
import SectionHeader from '@/components/ui/SectionHeader'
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
    technicalImplementation?: unknown
    results?: unknown
    links?: unknown
}

// Get all unique categories from projects
const getAllCategories = () => {
    const categoriesSet = new Set<string>()
        ; (featuredProjects as Project[]).forEach(project => {
            project.category.forEach(cat => categoriesSet.add(cat))
        })
    return ['All', ...Array.from(categoriesSet).sort()]
}

export default function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState('All')
    const [selectedProject, setSelectedProject] = useState<Project | null>(null)

    const categories = getAllCategories()

    // Filter projects based on active category
    const allProjects = featuredProjects as Project[]

    const filteredProjects = activeFilter === 'All'
        ? allProjects
        : allProjects.filter(project => project.category.includes(activeFilter))

    const handleProjectClick = (projectId: string) => {
        const project = (featuredProjects as Project[]).find((p) => p.id === projectId)
        if (project) {
            setSelectedProject(project)
        }
    }

    return (
        <>
            <section
                id="projects"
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
                            title="All Projects"
                            subtitle="Technical projects spanning machine learning, robotics, and software development"
                            icon={<Folder className="w-10 h-10" />}
                        />
                    </motion.div>

                    {/* Filter Bar */}
                    <motion.div
                        className="mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <Filter className="w-5 h-5 text-accent-cyan" />
                            <span className="text-text-secondary font-medium">Filter by category:</span>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveFilter(category)}
                                    className={`
                    px-4 py-2 rounded-full font-medium text-sm transition-all duration-300
                    ${activeFilter === category
                                            ? 'bg-accent-cyan text-primary-navy shadow-lg shadow-accent-cyan/30'
                                            : 'bg-primary-cardBg text-text-secondary border border-accent-cyan/20 hover:border-accent-cyan/40 hover:text-accent-cyan'
                                        }
                  `}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Project Count */}
                        <p className="mt-4 text-sm text-text-tertiary">
                            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                            {activeFilter !== 'All' && ` in ${activeFilter}`}
                        </p>
                    </motion.div>

                    {/* Projects Grid */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeFilter}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {filteredProjects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <ProjectCard
                                        id={project.id}
                                        title={project.title}
                                        tagline={project.tagline}
                                        category={project.category}
                                        technologies={project.technologies}
                                        thumbnail={project.thumbnail}
                                        onClick={() => handleProjectClick(project.id)}
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {/* Empty State */}
                    {filteredProjects.length === 0 && (
                        <motion.div
                            className="text-center py-20"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <Folder className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
                            <p className="text-text-secondary text-lg">
                                No projects found in this category
                            </p>
                            <button
                                onClick={() => setActiveFilter('All')}
                                className="mt-4 text-accent-cyan hover:text-accent-purple transition-colors"
                            >
                                View all projects →
                            </button>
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
