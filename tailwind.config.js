module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./components/**/*.{html,js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Misted Serenity Palette
        primary: {
          50: "#F5F3F8", // lavender-50
          100: "#EDE8F4", // lavender-100
          200: "#E6E0F0", // lavender-200 - Misted lavender for contemplative brand foundation
          300: "#D4C9E3", // lavender-300
          500: "#B8A8D1", // lavender-500
          700: "#8B7AA8", // lavender-700
          DEFAULT: "#E6E0F0" // lavender-200
        },
        
        // Secondary Colors
        secondary: {
          50: "#FEFCF9", // stone-50
          100: "#F5F2E8", // stone-100 - Warm beige providing gentle content canvas
          200: "#EDE8DC", // stone-200
          300: "#E0D8C8", // stone-300
          DEFAULT: "#F5F2E8" // stone-100
        },
        
        // Accent Colors
        accent: {
          100: "#E2E8F0", // blue-gray-100
          200: "#CBD5E1", // blue-gray-200
          300: "#B8C5D6", // blue-gray-300 - Muted blue for interactive focus moments
          400: "#94A3B8", // blue-gray-400
          500: "#64748B", // blue-gray-500
          DEFAULT: "#B8C5D6" // blue-gray-300
        },
        
        // Background & Surface
        background: "#FEFCF9", // cream-50 - Softest cream for extended reading comfort
        surface: {
          100: "#F8F4F5", // rose-25
          200: "#F0E6E8", // rose-50 - Faint pink for subtle content elevation
          DEFAULT: "#F0E6E8" // rose-50
        },
        
        // Text Colors
        text: {
          primary: "#2D2A32", // gray-800 - Deep charcoal for clear readability
          secondary: "#6B6570", // gray-500 - Medium gray for supporting information hierarchy
          muted: "#9CA3AF" // gray-400
        },
        
        // Status Colors
        success: {
          50: "#F0F9FF", // green-50
          100: "#DCFCE7", // green-100
          300: "#A8C4A2", // green-300 - Sage green for positive confirmation moments
          DEFAULT: "#A8C4A2" // green-300
        },
        
        warning: {
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          200: "#E6C79C", // amber-200 - Warm amber for gentle attention guidance
          DEFAULT: "#E6C79C" // amber-200
        },
        
        error: {
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          300: "#D4A5A5", // red-300 - Dusty rose for helpful concern communication
          DEFAULT: "#D4A5A5" // red-300
        }
      },
      
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        accent: ['Crimson Text', 'serif'],
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif']
      },
      
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.6rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.3' }],
        '6xl': ['3.75rem', { lineHeight: '1.3' }]
      },
      
      boxShadow: {
        'soft': '0 4px 20px rgba(45, 42, 50, 0.08)',
        'deep': '0 8px 32px rgba(45, 42, 50, 0.12)',
        'organic': '0 6px 24px rgba(45, 42, 50, 0.06)',
        'gentle': '0 2px 12px rgba(45, 42, 50, 0.04)'
      },
      
      animation: {
        'gentle-float': 'gentle-float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out'
      },
      
      keyframes: {
        'gentle-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        }
      },
      
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
        '600': '600ms'
      },
      
      transitionTimingFunction: {
        'contemplative': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'gentle': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem'
      },
      
      backdropBlur: {
        'xs': '2px'
      }
    }
  },
  plugins: [
    function({ addUtilities }) {
      const newUtilities = {
        '.transition-contemplative': {
          transition: 'all 300ms cubic-bezier(0.4, 0, 0.2, 1)'
        },
        '.transition-reveal': {
          transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)'
        },
        '.transition-artwork': {
          transition: 'all 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        },
        '.border-muted': {
          borderColor: 'rgba(184, 197, 214, 0.3)'
        }
      }
      addUtilities(newUtilities)
    }
  ]
}