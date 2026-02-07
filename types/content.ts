// Type definitions for content structure

export interface PersonalInfo {
    name: string
    title: string
    university: string
    universityShort: string
    degree: string
    expectedGraduation: string
    graduationYear: string
    location: string
    tagline: string
    bio: {
        paragraph1: string
        paragraph2: string
        paragraph3: string
        paragraph4: string
    }
    quickStats: {
        degree: string
        graduationYear: string
        researchAreas: string
        projects: string
    }
    researchInterests: string[]
    contact: {
        email: string
        github: string
        linkedin: string
        scholar: string
        twitter: string
    }
    profileImage: string
    profileImageAlt: string
    resume: string
}

export interface Research {
    title: string
    lab: string
    institution: string
    advisor: string
    duration: string
    status: string
    heroImage: string
    heroImageAlt: string
    problem: string
    yourRole: string[]
    methodology: string[]
    progressAndFindings: string[]
    technologies: string[]
    impact: string
    resources: {
        documentation?: string
        poster?: string
        presentation?: string
        code?: string
        draft?: string
    }
}

export interface Project {
    id: string
    title: string
    tagline: string
    category: string[]
    featured: boolean
    isParentProject?: boolean
    displayOrder?: number
    thumbnail: string
    heroImage: string
    overview: string
    problem: string
    solution: string
    technicalImplementation: {
        architecture: string
        keyComponents: string[]
        challenges: string[]
    }
    results: {
        metrics: string[]
        impact: string
    }
    technologies: string[]
    links: {
        demo?: string
        github?: string
        documentation?: string
        blogPost?: string
    }
    media: {
        screenshots: string[]
        demoVideo?: string
        demoGif?: string
    }
    duration: string
    teamSize: string
    context: string
    subProjects?: SubProject[]
}

export interface SubProject {
    name: string
    description: string
    technologies: string[]
    learnings: string
    link?: string
}

export interface Experience {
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

export interface SkillCategory {
    name: string
    icon: string
    skills: Skill[]
}

export interface Skill {
    name: string
    icon: string
    proficiency: number | null
}

export interface Course {
    title: string
    code: string
    professor: string
    semester: string
    grade: string
    description: string
    keyTopics: string[]
    relevance: string
}

export interface Certification {
    title: string
    organization: string
    date: string
    credentialId?: string
    description: string
    topics: string[]
    relevance: string
    link?: string
}

export interface BlogPost {
    id: string
    title: string
    excerpt: string
    date: string
    readTime: string
    category: string
    tags: string[]
    thumbnail: string
    featured: boolean
}

export interface SiteMetadata {
    title: string
    description: string
    url: string
    author: string
    keywords: string[]
}
