'use client'

import { motion } from 'framer-motion'
import { Code, Cpu, Brain, Wrench, BookOpen, LucideIcon } from 'lucide-react'

interface Skill {
    name: string
    icon: string
}

interface SkillCategory {
    name: string
    icon: string
    skills: Skill[]
}

interface SkillGridProps {
    categories: SkillCategory[]
}

// Map icon names to Lucide components
const iconMap: Record<string, LucideIcon> = {
    code: Code,
    cpu: Cpu,
    brain: Brain,
    wrench: Wrench,
    book: BookOpen,
}

export default function SkillGrid({ categories }: SkillGridProps) {
    return (
        <div className="space-y-16">
            {categories.map((category, categoryIdx) => {
                const CategoryIcon = iconMap[category.icon] || Code

                return (
                    <motion.div
                        key={category.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: categoryIdx * 0.1 }}
                        viewport={{ once: true }}
                    >
                        {/* Category Header */}
                        <div className="flex items-center gap-3 mb-6">
                            <CategoryIcon className="w-6 h-6 text-accent-cyan" />
                            <h3 className="text-2xl font-heading font-semibold text-text-heading">
                                {category.name}
                            </h3>
                        </div>

                        {/* Skills Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {category.skills.map((skill, skillIdx) => (
                                <motion.div
                                    key={skill.name}
                                    className="bg-primary-cardBg border border-accent-cyan/20 rounded-xl p-4 flex flex-col items-center gap-3 hover:border-accent-cyan/40 hover:shadow-lg hover:shadow-accent-cyan/10 transition-all duration-300 group cursor-pointer"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: skillIdx * 0.05 }}
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    {/* Skill Icon Placeholder */}
                                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-cyan/20 to-accent-purple/20 flex items-center justify-center group-hover:from-accent-cyan/30 group-hover:to-accent-purple/30 transition-all">
                                        <div className="w-8 h-8 rounded bg-gradient-to-br from-accent-cyan/40 to-accent-purple/40 group-hover:from-accent-cyan/50 group-hover:to-accent-purple/50 transition-all" />
                                    </div>

                                    {/* Skill Name */}
                                    <span className="text-sm font-medium text-text-primary text-center group-hover:text-accent-cyan transition-colors">
                                        {skill.name}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )
            })}
        </div>
    )
}
