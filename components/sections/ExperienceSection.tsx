'use client'

import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experiences } from '@/lib/content'
import SectionHeader from '@/components/ui/SectionHeader'
import { Timeline, TimelineItem } from '@/components/ui/Timeline'
import ExperienceCard from '@/components/features/ExperienceCard'

// Define experience type
interface Experience {
    organization: string
    role: string
    duration: string
    type: string
    current: boolean
    description: string
    responsibilities: string[]
    impact: string
    technologies: string[]
    logo: string
}

export default function ExperienceSection() {
    const experienceList = experiences as Experience[]

    return (
        <section
            id="experience"
            className="min-h-screen bg-primary-navy py-20 lg:py-32"
        >
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <SectionHeader
                        title="Experience & Leadership"
                        subtitle="Technical leadership, research, and community building across multiple roles"
                        icon={<Briefcase className="w-10 h-10" />}
                    />
                </motion.div>

                {/* Timeline */}
                <Timeline>
                    {experienceList.map((experience, index) => (
                        <TimelineItem key={index} isActive={experience.current} isOdd={index % 2 === 1}>
                            <ExperienceCard
                                experience={experience}
                                index={index}
                                isOdd={index % 2 === 1}
                            />
                        </TimelineItem>
                    ))}
                </Timeline>

                {/* Timeline Summary */}
                <motion.div
                    className="mt-16 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <p className="text-text-secondary text-sm">
                        {experienceList.length} positions spanning{' '}
                        {experienceList[experienceList.length - 1]?.duration.split(' - ')[0]} to Present
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
