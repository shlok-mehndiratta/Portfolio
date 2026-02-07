'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { personalInfo } from '@/lib/content'
import { scrollToSection } from '@/lib/utils'

export default function HeroSection() {
    const handleDownloadResume = () => {
        // Create a link and trigger download
        const link = document.createElement('a')
        link.href = personalInfo.resume
        link.download = 'Shlok_Mehndiratta_Resume.pdf'
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center bg-primary-navy overflow-hidden"
        >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan via-transparent to-accent-purple" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
                {/* Name with Gradient */}
                <motion.h1
                    className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <span className="bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-cyan bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                        {personalInfo.name}
                    </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.h2
                    className="text-xl md:text-2xl font-body font-medium text-text-secondary mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                >
                    {personalInfo.title}
                </motion.h2>

                {/* Tagline */}
                <motion.p
                    className="text-lg md:text-xl font-body text-text-primary max-w-2xl mx-auto mb-10 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                >
                    {personalInfo.tagline}
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                >
                    {/* Primary CTA - View Research */}
                    <button
                        onClick={() => scrollToSection('research')}
                        className="px-8 py-3 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-cyan/30 hover:scale-105 transition-all duration-300"
                    >
                        View Research
                    </button>

                    {/* Secondary CTA - Download Resume */}
                    <button
                        onClick={handleDownloadResume}
                        className="px-8 py-3 rounded-lg border-2 border-accent-cyan text-accent-cyan font-semibold hover:bg-accent-cyan/10 hover:scale-105 transition-all duration-300"
                    >
                        Download Resume
                    </button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
                onClick={() => scrollToSection('about')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{
                    opacity: { delay: 1, duration: 0.5 },
                    y: { repeat: Infinity, duration: 2, ease: 'easeInOut' },
                }}
            >
                <ChevronDown className="w-8 h-8 text-accent-cyan" />
            </motion.div>
        </section>
    )
}
