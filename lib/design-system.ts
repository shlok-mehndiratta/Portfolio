/**
 * DESIGN SYSTEM - SHLOK MEHNDIRATTA PORTFOLIO
 * 
 * All design tokens and styling constants.
 * DO NOT deviate from these values.
 */

export const designSystem = {
    colors: {
        primary: {
            navy: '#0A0E27',
            darkNavy: '#1A1F3A',
            cardBg: '#15192D',
        },
        accent: {
            cyan: '#00D9FF',
            purple: '#7B2FFF',
            green: '#00FF88',
            blue: '#3B82F6',
        },
        text: {
            primary: '#E8E8E8',
            secondary: '#A0A0A0',
            tertiary: '#64748B',
            heading: '#F1F5F9',
        },
    },

    spacing: {
        xs: '0.5rem',
        sm: '1rem',
        md: '1.5rem',
        lg: '2rem',
        xl: '3rem',
        '2xl': '4rem',
        '3xl': '6rem',
    },

    breakpoints: {
        mobile: '640px',
        tablet: '768px',
        laptop: '1024px',
        desktop: '1280px',
    },

    shadows: {
        card: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
        cardHover: '0 20px 40px rgba(0, 217, 255, 0.2)',
        glow: '0 0 20px rgba(0, 217, 255, 0.3)',
    },
}

export default designSystem
