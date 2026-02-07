'use client'

import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, Twitter, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { personalInfo } from '@/lib/content'
import SectionHeader from '@/components/ui/SectionHeader'
import ContactForm from '@/components/features/ContactForm'

// Define contact type
interface ContactInfo {
    email: string
    github: string
    linkedin: string
    twitter: string
}

interface PersonalInfo {
    contact: ContactInfo
}

const socialLinks = [
    {
        name: 'Email',
        key: 'email',
        icon: Mail,
        color: 'hover:text-accent-cyan',
        isMailto: true,
    },
    {
        name: 'GitHub',
        key: 'github',
        icon: Github,
        color: 'hover:text-accent-purple',
        isMailto: false,
    },
    {
        name: 'LinkedIn',
        key: 'linkedin',
        icon: Linkedin,
        color: 'hover:text-blue-400',
        isMailto: false,
    },
    {
        name: 'Twitter',
        key: 'twitter',
        icon: Twitter,
        color: 'hover:text-accent-cyan',
        isMailto: false,
    },
]

export default function ContactSection() {
    const info = personalInfo as PersonalInfo

    // IMPORTANT: Replace with your actual Formspree endpoint
    // Get one at https://formspree.io (free tier available)
    // Leave empty to use console.log for testing
    const FORMSPREE_ENDPOINT = '' // e.g., 'https://formspree.io/f/your-form-id'

    const getUrl = (key: string, isMailto: boolean) => {
        const value = info.contact[key as keyof ContactInfo]
        if (isMailto) {
            return `mailto:${value}`
        }
        return value
    }

    return (
        <section
            id="contact"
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
                        title="Get In Touch"
                        subtitle="Let's connect! Whether you want to discuss research, projects, or just say hello."
                        icon={<MessageSquare className="w-10 h-10" />}
                    />
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <ContactForm formspreeEndpoint={FORMSPREE_ENDPOINT} />
                </motion.div>

                {/* Divider */}
                <motion.div
                    className="my-12 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    <div className="h-px w-16 bg-accent-cyan/20" />
                    <span className="mx-4 text-sm text-text-tertiary">or</span>
                    <div className="h-px w-16 bg-accent-cyan/20" />
                </motion.div>

                {/* Social Links */}
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                >
                    <p className="text-text-secondary mb-6">
                        Reach out directly via:
                    </p>

                    <div className="flex items-center justify-center gap-6">
                        {socialLinks.map((social) => {
                            const url = getUrl(social.key, social.isMailto)
                            return url ? (
                                <Link
                                    key={social.name}
                                    href={url}
                                    target={social.isMailto ? undefined : '_blank'}
                                    rel={social.isMailto ? undefined : 'noopener noreferrer'}
                                    className={`
                    group flex flex-col items-center gap-2
                    text-text-secondary transition-all duration-300
                    ${social.color}
                  `}
                                    aria-label={social.name}
                                >
                                    <div className="p-3 rounded-lg bg-primary-cardBg border border-accent-cyan/20 group-hover:border-accent-cyan/40 group-hover:shadow-lg group-hover:shadow-accent-cyan/10 group-hover:scale-110 transition-all duration-300">
                                        <social.icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-xs font-medium">{social.name}</span>
                                </Link>
                            ) : null
                        })}
                    </div>

                    {/* Direct Email Display */}
                    <div className="mt-8 p-4 rounded-lg bg-primary-cardBg/50 border border-accent-cyan/10 inline-block">
                        <p className="text-sm text-text-tertiary mb-1">Direct email</p>
                        <a
                            href={`mailto:${info.contact.email}`}
                            className="text-accent-cyan hover:text-accent-purple transition-colors font-mono"
                        >
                            {info.contact.email}
                        </a>
                    </div>
                </motion.div>

                {/* Response Time Note */}
                <motion.div
                    className="mt-12 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    viewport={{ once: true }}
                >
                    <p className="text-sm text-text-tertiary">
                        I typically respond within 24-48 hours
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
