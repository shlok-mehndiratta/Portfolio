'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Twitter, GraduationCap, Calendar, Target, Folder } from 'lucide-react'
import Link from 'next/link'
import { personalInfo } from '@/lib/content'

const socialLinks = [
    {
        name: 'GitHub',
        url: personalInfo.contact.github,
        icon: Github,
    },
    {
        name: 'LinkedIn',
        url: personalInfo.contact.linkedin,
        icon: Linkedin,
    },
    {
        name: 'Email',
        url: `mailto:${personalInfo.contact.email}`,
        icon: Mail,
    },
    {
        name: 'Twitter',
        url: personalInfo.contact.twitter,
        icon: Twitter,
    },
]

const quickStats = [
    {
        icon: GraduationCap,
        label: 'Degree',
        value: personalInfo.quickStats.degree,
    },
    {
        icon: Calendar,
        label: 'Graduation',
        value: personalInfo.quickStats.graduationYear,
    },
    {
        icon: Target,
        label: 'Research Areas',
        value: personalInfo.quickStats.researchAreas,
    },
    {
        icon: Folder,
        label: 'Projects',
        value: personalInfo.quickStats.projects,
    },
]

export default function AboutSection() {
    return (
        <section
            id="about"
            className="min-h-screen bg-primary-navy py-20 lg:py-32"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Title */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-heading font-bold text-text-heading mb-2">
                        About Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full" />
                </motion.div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
                    {/* Left Column - Bio (60%) */}
                    <motion.div
                        className="lg:col-span-3 space-y-6"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-lg text-text-primary leading-relaxed">
                            {personalInfo.bio.paragraph1}
                        </p>
                        <p className="text-lg text-text-primary leading-relaxed">
                            {personalInfo.bio.paragraph2}
                        </p>
                        <p className="text-lg text-text-primary leading-relaxed">
                            {personalInfo.bio.paragraph3}
                        </p>
                        <p className="text-lg text-text-primary leading-relaxed">
                            {personalInfo.bio.paragraph4}
                        </p>
                    </motion.div>

                    {/* Right Column - Image, Stats, Interests (40%) */}
                    <motion.div
                        className="lg:col-span-2 space-y-8"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        viewport={{ once: true }}
                    >
                        {/* Profile Image */}
                        <div className="flex justify-center lg:justify-start">
                            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-accent-cyan shadow-lg shadow-accent-cyan/30">
                                {/* Placeholder gradient - replace with actual image later */}
                                <div className="w-full h-full bg-gradient-to-br from-accent-cyan to-accent-purple" />
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="bg-primary-cardBg border border-accent-cyan/20 rounded-xl p-6 hover:border-accent-cyan/40 transition-colors">
                            <h3 className="text-xl font-heading font-semibold text-text-heading mb-4">
                                Quick Stats
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                {quickStats.map((stat, index) => (
                                    <div
                                        key={index}
                                        className="flex flex-col items-start space-y-1"
                                    >
                                        <stat.icon className="w-5 h-5 text-accent-cyan mb-1" />
                                        <span className="text-xs text-text-tertiary">
                                            {stat.label}
                                        </span>
                                        <span className="text-sm font-semibold text-text-primary">
                                            {stat.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Research Interests */}
                        <div className="bg-primary-cardBg border border-accent-cyan/20 rounded-xl p-6 hover:border-accent-cyan/40 transition-colors">
                            <h3 className="text-xl font-heading font-semibold text-text-heading mb-4">
                                Research Interests
                            </h3>
                            <ul className="space-y-2">
                                {personalInfo.researchInterests.map((interest, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start space-x-2 text-text-primary"
                                    >
                                        <span className="text-accent-cyan mt-1">•</span>
                                        <span className="text-sm">{interest}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Social Links */}
                        <div className="bg-primary-cardBg border border-accent-cyan/20 rounded-xl p-6 hover:border-accent-cyan/40 transition-colors">
                            <h3 className="text-xl font-heading font-semibold text-text-heading mb-4">
                                Connect
                            </h3>
                            <div className="flex items-center space-x-4">
                                {socialLinks.map((social) => (
                                    social.url && (
                                        <Link
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-text-secondary hover:text-accent-cyan hover:scale-110 transition-all"
                                            aria-label={social.name}
                                        >
                                            <social.icon className="w-6 h-6" />
                                        </Link>
                                    )
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
