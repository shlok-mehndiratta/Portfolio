import Link from 'next/link'
import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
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

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-primary-darkNavy border-t border-accent-cyan/10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
                <div className="flex flex-col items-center space-y-4">
                    {/* Social Links */}
                    <div className="flex items-center space-x-6">
                        {socialLinks.map((social) => (
                            social.url && (
                                <Link
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-text-secondary hover:text-accent-cyan transition-colors"
                                    aria-label={social.name}
                                >
                                    <social.icon className="w-5 h-5" />
                                </Link>
                            )
                        ))}
                    </div>

                    {/* Copyright */}
                    <p className="text-sm text-text-tertiary text-center">
                        © {currentYear} {personalInfo.name}
                    </p>

                    {/* Built With */}
                    <p className="text-xs text-text-tertiary text-center">
                        Built with Next.js & <span className="text-red-500">❤️</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
