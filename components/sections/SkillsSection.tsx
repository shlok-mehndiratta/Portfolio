'use client'

import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { skills } from '@/lib/content'
import SectionHeader from '@/components/ui/SectionHeader'
import SkillGrid from '@/components/features/SkillGrid'

// Define skills type
interface Skill {
    name: string
    icon: string
}

interface SkillCategory {
    name: string
    icon: string
    skills: Skill[]
}

interface SkillsData {
    categories: SkillCategory[]
}

export default function SkillsSection() {
    const skillsData = skills as SkillsData

    return (
        <section
            id="skills"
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
                        title="Technical Skills"
                        subtitle="Tools and technologies I use to build robust systems"
                        icon={<Zap className="w-10 h-10" />}
                    />
                </motion.div>

                {/* Skills Grid */}
                <SkillGrid categories={skillsData.categories} />

                {/* Skill Count Summary */}
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <p className="text-text-tertiary text-sm">
                        {skillsData.categories.reduce((acc, cat) => acc + cat.skills.length, 0)} technologies across{' '}
                        {skillsData.categories.length} categories
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
