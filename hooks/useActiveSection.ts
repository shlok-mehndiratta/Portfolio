'use client'

import { useEffect, useState } from 'react'

const sectionIds = [
    'hero',
    'about',
    'research',
    'projects',
    'experience',
    'skills',
    'education',
    'writing',
    'contact',
]

export function useActiveSection() {
    const [activeSection, setActiveSection] = useState('')

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 100

            for (let i = sectionIds.length - 1; i >= 0; i--) {
                const section = document.getElementById(sectionIds[i])
                if (section) {
                    const sectionTop = section.offsetTop
                    if (scrollPosition >= sectionTop) {
                        setActiveSection(sectionIds[i])
                        break
                    }
                }
            }
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll() // Check on mount

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return activeSection
}
