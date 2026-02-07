# PORTFOLIO WEBSITE - COMPLETE PROJECT SPECIFICATION
**For: Shlok Mehndiratta**  
**Version: 1.0**  
**Date: February 2026**

---

## 📋 TABLE OF CONTENTS

1. [Project Overview](#project-overview)
2. [Technical Stack](#technical-stack)
3. [File Structure](#file-structure)
4. [Content Architecture](#content-architecture)
5. [Design System](#design-system)
6. [Section Specifications](#section-specifications)
7. [Component Library](#component-library)
8. [Responsive Design](#responsive-design)
9. [Performance Requirements](#performance-requirements)
10. [Deployment](#deployment)

---

## 🎯 PROJECT OVERVIEW

### Mission Statement
Create a professional portfolio website showcasing Shlok Mehndiratta's research, projects, and technical expertise in robotics, control systems, and machine learning.

### Target Audience
- Graduate school admissions committees
- Research lab recruiters
- Tech company hiring managers
- Academic collaborators
- Fellow researchers and students

### Primary Goals
1. **Showcase Research**: Highlight vision-based autonomous navigation research
2. **Demonstrate Skills**: Display technical breadth across ML, robotics, and systems
3. **Build Credibility**: Show leadership, coursework, and continuous learning
4. **Enable Contact**: Make it easy for opportunities to reach out

---

## 💻 TECHNICAL STACK

### Framework & Core
```
Framework: Next.js 14.2.0 (App Router)
Language: TypeScript 5.3.0
Styling: Tailwind CSS 3.4.0
Animations: Framer Motion 11.0.0
```

### Libraries & Tools
```
Icons: Lucide React 0.263.1
Fonts: Google Fonts (Space Grotesk, Inter, JetBrains Mono)
Forms: React Hook Form 7.49.0 (for contact form)
Markdown: react-markdown 9.0.0 (for blog content)
```

### Development Tools
```
Package Manager: npm
Linting: ESLint
Formatting: Prettier
Version Control: Git
```

### Deployment
```
Platform: Vercel
Domain: TBD
```

---

## 📁 FILE STRUCTURE

```
portfolio-website/
├── public/
│   ├── images/
│   │   ├── profile.jpg                    # Profile photo
│   │   ├── research/
│   │   │   └── uav-ugv-navigation-pipeline.jpg
│   │   ├── projects/
│   │   │   ├── pointcloud-thumb.jpg
│   │   │   ├── pointcloud-hero.jpg
│   │   │   ├── oil-spill-thumb.jpg
│   │   │   ├── oil-spill-hero.jpg
│   │   │   ├── mpc-thumb.jpg
│   │   │   ├── gradient-descent-thumb.jpg
│   │   │   ├── cs50-thumb.jpg
│   │   │   └── [project screenshots]
│   │   ├── experiences/
│   │   │   ├── aarohan-logo.png
│   │   │   ├── geoai-logo.png
│   │   │   └── armageddon-logo.png
│   │   ├── blog/
│   │   │   └── cs50-web-thumb.jpg
│   │   └── certifications/
│   │       └── quantum-computing-cdac.jpg
│   ├── icons/                             # Technology icons (SVG)
│   │   ├── python.svg
│   │   ├── cpp.svg
│   │   ├── pytorch.svg
│   │   └── [all skill icons]
│   ├── files/
│   │   └── Shlok_Mehndiratta_Resume.pdf
│   └── favicon.ico
│
├── src/
│   ├── app/
│   │   ├── layout.tsx                     # Root layout
│   │   ├── page.tsx                       # Home page (all sections)
│   │   ├── globals.css                    # Global styles + Tailwind
│   │   └── fonts.ts                       # Font configuration
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navigation.tsx             # Fixed navbar
│   │   │   ├── Footer.tsx                 # Footer component
│   │   │   └── ScrollToTop.tsx            # Scroll to top button
│   │   │
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx            # Section 1: Hero
│   │   │   ├── AboutSection.tsx           # Section 2: About
│   │   │   ├── ResearchSection.tsx        # Section 3: Research + Featured
│   │   │   ├── ProjectsSection.tsx        # Section 4: All Projects Grid
│   │   │   ├── ExperienceSection.tsx      # Section 5: Timeline
│   │   │   ├── SkillsSection.tsx          # Section 6: Skills Grid
│   │   │   ├── CourseworkSection.tsx      # Section 7: Coursework
│   │   │   ├── CertificationsSection.tsx  # Section 8: Certifications
│   │   │   ├── WritingSection.tsx         # Section 9: Blog
│   │   │   └── ContactSection.tsx         # Section 10: Contact
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx                 # Reusable button
│   │   │   ├── Card.tsx                   # Reusable card
│   │   │   ├── Badge.tsx                  # Skill/tech badges
│   │   │   ├── Input.tsx                  # Form input
│   │   │   ├── TextArea.tsx               # Form textarea
│   │   │   ├── Modal.tsx                  # Project detail modal
│   │   │   ├── Timeline.tsx               # Timeline component
│   │   │   └── SectionHeader.tsx          # Section title component
│   │   │
│   │   └── features/
│   │       ├── ProjectCard.tsx            # Project card component
│   │       ├── ProjectModal.tsx           # Project detail modal
│   │       ├── ResearchCard.tsx           # Research display card
│   │       ├── ExperienceCard.tsx         # Experience timeline card
│   │       ├── CourseCard.tsx             # Course display card
│   │       ├── BlogCard.tsx               # Blog post card
│   │       ├── SkillGrid.tsx              # Skills grid component
│   │       └── ContactForm.tsx            # Contact form
│   │
│   ├── lib/
│   │   ├── design-system.ts               # Design tokens
│   │   ├── content.ts                     # Content data (from JSON)
│   │   ├── utils.ts                       # Utility functions
│   │   └── constants.ts                   # App constants
│   │
│   └── types/
│       ├── content.ts                     # TypeScript interfaces
│       └── components.ts                  # Component prop types
│
├── content/
│   └── portfolio-master-content.json      # All website content
│
├── .env.local                             # Environment variables
├── .gitignore
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
├── README.md
└── PROGRESS.md                            # Build progress tracking
```

---

## 📊 CONTENT ARCHITECTURE

### Content Structure
All content is stored in `/content/portfolio-master-content.json` and imported into the application.

### Content Categories
```
1. Site Metadata (SEO, meta tags)
2. Personal Information (bio, contact, stats)
3. Research Experience (1 research project)
4. Featured Projects (2 projects)
5. All Projects (5 total projects including CS50 parent)
6. Experiences (3 timeline items)
7. Skills (5 categories)
8. Coursework (4 courses)
9. Certifications (1 certification)
10. Writing (1 blog post + book section hidden)
```

### Data Flow
```
JSON Content → TypeScript Interfaces → React Components → UI
```

---

## 🎨 DESIGN SYSTEM

### Design Philosophy
- **Professional but not corporate**: Clean, modern, technical
- **EECS-inspired aesthetics**: Circuit board motifs, tech colors
- **Content-first**: Design serves the content, not the other way around
- **Performance-oriented**: Fast loading, smooth animations

### Core Design Principles
1. **Consistency**: Unified spacing, colors, typography
2. **Hierarchy**: Clear visual hierarchy guides the eye
3. **Responsiveness**: Mobile-first, works on all devices
4. **Accessibility**: WCAG AA compliant, keyboard navigable
5. **Performance**: Optimized images, code splitting, lazy loading

### Color Usage Guidelines
```
Primary Navy (#0A0E27): Main background, creates depth
Card Background (#15192D): Content containers
Cyan Accent (#00D9FF): Links, primary CTAs, highlights
Purple Accent (#7B2FFF): Secondary CTAs, important elements
Text Primary (#E8E8E8): All body text
Text Secondary (#A0A0A0): Supporting information
```

### Typography Scale
```
H1 (Hero): 3.5rem desktop, 2.5rem mobile - Name/main heading
H2 (Sections): 2.5rem desktop, 2rem mobile - Section titles
H3 (Cards): 1.75rem desktop, 1.5rem mobile - Card titles
Body: 1rem - All body text
Small: 0.875rem - Meta information, tags
```

---

## 📐 SECTION SPECIFICATIONS

### SECTION 1: HERO
```
Component: HeroSection.tsx
Height: 100vh (full viewport)
Layout: Centered content with animated background

Content:
- Name (H1, gradient text effect)
- Title/Role (H3)
- Tagline (H4, typewriter effect optional)
- 2 CTA buttons (View Research, Download Resume)
- Scroll indicator (animated down arrow)

Background:
- Subtle animated circuit path pattern (CSS/SVG)
- OR particle effect (optional, keep subtle)

Animations:
- Fade in on load
- Stagger animation for text elements
- Hover effects on buttons
```

### SECTION 2: ABOUT
```
Component: AboutSection.tsx
Layout: Two-column (60/40) on desktop, single column on mobile

Left Column:
- Section title "About Me"
- 4 paragraphs of bio text
- Natural prose formatting (no bullet points)

Right Column:
- Profile image (rounded, with subtle glow)
- Quick Stats (4 items in grid)
  - Degree
  - Graduation Year
  - Research Areas
  - Projects Count
- Research Interests (3 items, simple list)
- Social links (GitHub, LinkedIn, Email icons)

Animations:
- Slide up on scroll into view
- Profile image: subtle scale on hover
```

### SECTION 3: RESEARCH & FEATURED PROJECTS
```
Component: ResearchSection.tsx
Layout: Large research card + 2 featured project cards below

Research Card (Full Width):
- Hero image
- Project title (H2)
- Lab, Advisor, Duration
- Problem statement
- Your role (3 bullets)
- Methodology (3 bullets)
- Progress & findings (3 bullets)
- Technologies (badges)
- Impact statement
- Link to documentation (if exists)

Featured Projects (2 cards side by side):
- Thumbnail image
- Project title
- Tagline
- Category badges
- "View Details" button → Opens modal

Animations:
- Research card: slide up with delay
- Project cards: stagger animation
- Hover: lift effect with glow
```

### SECTION 4: ALL PROJECTS
```
Component: ProjectsSection.tsx
Layout: Filter bar + 3-column grid (responsive)

Filter Bar:
- [All] [ML/AI] [Robotics] [Systems] [Web Dev]
- Active filter highlighted

Project Grid:
- 5 project cards total
- Grid: 3 columns desktop, 2 tablet, 1 mobile
- CS50 card expands to show 5 sub-projects

Project Card:
- Thumbnail
- Title
- Tagline
- Tech badges
- Click → Opens detailed modal

Project Modal:
- Full project details
- Screenshots gallery
- Technologies
- Links (Demo, GitHub, etc.)
- Close button

Animations:
- Filter transition: smooth fade
- Cards: fade in on filter change
- Hover: lift + glow
```

### SECTION 5: EXPERIENCE & LEADERSHIP
```
Component: ExperienceSection.tsx
Layout: Vertical timeline

Timeline Structure:
- Vertical line down the center (mobile: left side)
- Dot at each experience
- Card alternating left/right (desktop), all right (mobile)

Experience Card:
- Organization logo (small icon)
- Role title (H3)
- Organization name
- Duration
- Type tag (e.g., "Technical Leadership")
- Description (1-2 sentences)
- Responsibilities (bullets)
- Impact statement
- Technologies (if applicable)

Animations:
- Timeline line animates as you scroll
- Cards fade in as they enter viewport
- Dots pulse when active
```

### SECTION 6: TECHNICAL SKILLS
```
Component: SkillsSection.tsx
Layout: Icon grid grouped by category

Structure:
- 5 skill categories
- Each category: title + icon grid

Skill Icon Card:
- Icon (SVG, 48x48px)
- Skill name below
- Subtle background card
- No percentage bars or proficiency indicators

Layout:
- Grid: 4 columns desktop, 3 tablet, 2 mobile
- Auto-flow for flexible number of items

Interactions:
- Hover: slight scale + glow
- Click: Filter projects using this skill (optional)

Animations:
- Stagger fade-in for each category
- Hover: smooth scale
```

### SECTION 7: COURSEWORK
```
Component: CourseworkSection.tsx
Layout: 2-column grid (1 column mobile)

Course Card:
- Course title + code (H3)
- Professor, Semester, Grade
- Description (2-3 sentences)
- Key Topics (bulleted list)
- Notable Project subsection:
  - Project title
  - Description
  - Achievement
  - Technologies
  - Link (if applicable)
- Relevance statement (how it connects to research)

Styling:
- Card with subtle border
- Expandable for "Key Topics" (optional)

Animations:
- Cards fade in on scroll
- Hover: subtle border glow
```

### SECTION 8: CERTIFICATIONS
```
Component: CertificationsSection.tsx
Layout: Compact horizontal cards

Certification Card:
- Certificate icon/logo
- Title (H3)
- Issuing organization
- Collaboration info (if applicable)
- Issue date
- Credential ID
- Description (2-3 sentences)
- Key topics (bulleted)
- Relevance statement
- View Credential button (if link exists)

Layout:
- Single row desktop, stack on mobile
- Compact design (not as tall as project cards)

Animations:
- Fade in
- Hover: subtle scale
```

### SECTION 9: WRITING & REFLECTIONS
```
Component: WritingSection.tsx
Layout: Featured post + grid of posts

Filter/Tabs:
- [Technical Posts] [Book Notes] [All]
- Book Notes tab hidden initially (no content yet)

Featured Blog Post (Large Card):
- Thumbnail image
- Title (H2)
- Publish date, read time, category
- Excerpt (2-3 sentences)
- "Read More" button → Full post page OR modal

Recent Posts Grid:
- Shows 1 post currently
- "More coming soon" message

Upcoming Content:
- Subtle callout box
- "More technical writing coming soon"
- Topics list

Animations:
- Featured post: slide up
- Post cards: stagger
- Hover: lift effect
```

### SECTION 10: CONTACT
```
Component: ContactSection.tsx
Layout: Centered form + social links

Contact Form:
- Name field
- Email field
- Message textarea
- Submit button
- Form validation
- Success/error messages

Below Form:
- "Or reach me at:"
- Email address (clickable)
- Social icons (GitHub, LinkedIn, Scholar)
- All links open in new tab

Form Handling:
- Use formspree.io or EmailJS
- Client-side validation
- Loading state on submit
- Success message on send

Styling:
- Clean, minimal form
- Glassmorphism inputs
- Accent-colored submit button

Animations:
- Form fields: subtle focus animation
- Submit button: hover scale
- Success message: fade in
```

---

## 🧩 COMPONENT LIBRARY

### Core UI Components

#### Button
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
}
```

#### Card
```typescript
interface CardProps {
  children: React.ReactNode;
  hover?: boolean;
  className?: string;
}
```

#### Badge
```typescript
interface BadgeProps {
  text: string;
  variant?: 'default' | 'accent' | 'success';
  icon?: string;
}
```

#### Modal
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}
```

---

## 📱 RESPONSIVE DESIGN

### Breakpoint Strategy
```
Mobile First: Base styles for mobile (< 640px)
Tablet: 768px - Adjust layouts, increase font sizes
Laptop: 1024px - Multi-column layouts, full navigation
Desktop: 1280px - Max content width, optimal spacing
```

### Key Responsive Changes

**Navigation:**
- Mobile: Hamburger menu
- Desktop: Full horizontal menu

**Hero:**
- Mobile: Smaller text, single CTA
- Desktop: Larger text, two CTAs side by side

**About:**
- Mobile: Single column, image at top
- Desktop: Two columns, image on right

**Projects:**
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns

**Skills:**
- Mobile: 2 columns
- Tablet: 3 columns
- Desktop: 4 columns

---

## ⚡ PERFORMANCE REQUIREMENTS

### Target Metrics
```
Lighthouse Performance Score: > 90
First Contentful Paint: < 1.5s
Largest Contentful Paint: < 2.5s
Time to Interactive: < 3.5s
Cumulative Layout Shift: < 0.1
```

### Optimization Strategies
1. **Image Optimization**
   - Use Next.js Image component
   - WebP format with JPEG fallback
   - Lazy loading below the fold
   - Responsive images (srcset)

2. **Code Splitting**
   - Dynamic imports for modals
   - Separate bundles for each section
   - Defer non-critical JavaScript

3. **Font Loading**
   - Subset fonts (Latin only)
   - Font-display: swap
   - Preload critical fonts

4. **Caching**
   - Static assets cached for 1 year
   - API routes cached appropriately

---

## 🚀 DEPLOYMENT

### Vercel Configuration
```javascript
// next.config.js
module.exports = {
  images: {
    domains: [],
    formats: ['image/webp', 'image/avif'],
  },
  reactStrictMode: true,
  swcMinify: true,
}
```

### Environment Variables
```
NEXT_PUBLIC_SITE_URL=https://shlok-mehndiratta.com
FORMSPREE_ENDPOINT=[to be added]
GOOGLE_ANALYTICS_ID=[to be added]
```

### SEO Configuration
```html
<meta name="description" content="Portfolio of Shlok Mehndiratta - EECS undergraduate researcher working at the intersection of robotics, control theory, and machine learning.">
<meta name="keywords" content="Robotics, Autonomous Systems, Control Theory, Machine Learning, EECS">
<meta property="og:title" content="Shlok Mehndiratta | EECS Researcher">
<meta property="og:description" content="...">
<meta property="og:image" content="/images/og-image.jpg">
```

---

## 📋 BUILD CHECKLIST

### Phase 1: Foundation
- [ ] Initialize Next.js project
- [ ] Set up Tailwind CSS
- [ ] Configure design system
- [ ] Create file structure
- [ ] Import content JSON
- [ ] Set up TypeScript interfaces

### Phase 2: Core Sections
- [ ] Build Navigation
- [ ] Build Hero Section
- [ ] Build About Section
- [ ] Build Contact Section

### Phase 3: Content Sections
- [ ] Build Research Section
- [ ] Build Projects Section (with modal)
- [ ] Build Experience Timeline
- [ ] Build Skills Grid
- [ ] Build Coursework Section
- [ ] Build Certifications Section
- [ ] Build Writing Section

### Phase 4: Interactions
- [ ] Add animations (Framer Motion)
- [ ] Implement modal functionality
- [ ] Add project filtering
- [ ] Set up contact form
- [ ] Add dark mode (if desired)

### Phase 5: Polish
- [ ] Responsive design refinement
- [ ] Image optimization
- [ ] Performance optimization
- [ ] SEO meta tags
- [ ] Accessibility audit

### Phase 6: Deployment
- [ ] Deploy to Vercel
- [ ] Connect custom domain
- [ ] Set up analytics
- [ ] Test on multiple devices

---

**END OF SPECIFICATION DOCUMENT**
