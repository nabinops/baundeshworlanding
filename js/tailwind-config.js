/**
 * Baundeshwor Design System — Tailwind CSS Theme Configuration
 * Aesthetic: Modern Liquidmorphism + Minimalism
 * Typography: Plus Jakarta Sans (400, 500, 600, 700, 800)
 */
tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: '#f0f8ff',
                    100: '#e0f1fe',
                    200: '#bae2fd',
                    300: '#7ccbfc',
                    400: '#36b0f8',
                    500: '#0a8fe0',
                    600: '#0272be',
                    700: '#045b9a',
                    800: '#084e7f',
                    900: '#0c416a',
                    950: '#082946',
                },
                purity: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    300: '#6ee7b7',
                    400: '#34d399',
                    500: '#10b981',
                    600: '#059669',
                    700: '#047857',
                    800: '#065f46',
                    900: '#064e3b',
                },
                canvas: '#f4f8fc',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
                '4xl': '2rem',
            },
            boxShadow: {
                glass: '0 8px 32px rgba(4, 91, 154, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.85)',
                'glass-lg': '0 20px 50px rgba(4, 91, 154, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                'glass-sm': '0 4px 16px rgba(4, 91, 154, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.75)',
                'btn-brand': '0 10px 25px -5px rgba(2, 114, 190, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
                'btn-brand-lg': '0 16px 32px -6px rgba(2, 114, 190, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
            },
            keyframes: {
                'fade-up': {
                    '0%': { opacity: '0', transform: 'translateY(18px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'float-slow': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'float-bubble': {
                    '0%': { transform: 'translateY(0) scale(0.3)', opacity: '0' },
                    '15%': { opacity: '0.65' },
                    '85%': { opacity: '0.4' },
                    '100%': { transform: 'translateY(-110vh) scale(1)', opacity: '0' },
                },
                'marquee-slide': {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(calc(-50% - 0.5rem))' },
                },
            },
            animation: {
                'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'fade-up-1': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s forwards',
                'fade-up-2': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards',
                'float-slow': 'float-slow 6s ease-in-out infinite',
                'float-slow-delayed': 'float-slow 7s ease-in-out 1.5s infinite',
                'marquee-slide': 'marquee-slide 38s linear infinite',
                'bubble-1': 'float-bubble 11s linear 0.5s infinite',
                'bubble-2': 'float-bubble 14s linear 2.5s infinite',
                'bubble-3': 'float-bubble 9s linear 1.2s infinite',
                'bubble-4': 'float-bubble 13s linear 4s infinite',
                'bubble-5': 'float-bubble 12s linear 0s infinite',
                'bubble-6': 'float-bubble 16s linear 3.2s infinite',
                'bubble-7': 'float-bubble 10s linear 1.8s infinite',
                'bubble-8': 'float-bubble 15s linear 2.8s infinite',
            },
        },
    },
};
