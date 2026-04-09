import type { Config } from 'tailwindcss';
import { fontFamily } from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';

const config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          contentVisibility: {
            auto: 'auto',
            hidden: 'hidden',
            visible: 'visible',
          },
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--success))',
          foreground: 'hsla(var(--success) / 0.15)',
        },
        progress: {
          DEFAULT: 'hsl(var(--progress))',
          foreground: 'hsla(var(--progress) / 0.15)',
        },
        error: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsla(var(--destructive) / 0.15)',
        },
        'blur-background': {
          DEFAULT: 'hsla(229, 84%, 5%, 0.2)',
          foreground: 'hsla(0, 0%, 100%, 1)',
        },
      },
      ringColor: {
        DEFAULT: 'hsl(var(--primary))',
      },
      boxShadow: {
        'icon-button': '0px 6px 25px -2px rgba(242, 48, 170, 0.31)',
        'use-case-card': '0px 6px 6px 0px rgba(189, 202, 214, 0.40)',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xs: 'calc(var(--radius) - 6px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'spin-slow': 'spin 3s linear infinite',
      },
      fontFamily: {
        sans: ['var(--font-sans)', ...fontFamily.sans],
      },
      fontSize: {
        '2xs': '0.625rem',
      },
      spacing: {
        'w-sidebar': '4.5rem',
        'w-sidebar-open': '15rem',
        'w-sidebar-item': '13rem',
        'mobile-header': '3.5rem',
        'mobile-h-screen': 'calc(100svh - 3.5rem)',
        6.5: '1.625rem',
        13: '3.25rem',
        13.5: '3.375rem',
        18: '4.5rem',
        18.5: '4.625rem',
        19: '4.75rem',
        19.5: '4.875rem',
        27: '6.75rem',
        29: '7.25rem',
        32: '8rem',
        33: '8.25rem',
        34: '8.5rem',
        35: '8.75rem',
        35.5: '8.875rem',
        37.5: '9.295rem',
        38.5: '9.625rem',
        45: '11.25rem',
        45.5: '11.375rem',
        62.5: '15.625rem',
        64.5: '16.125rem',
        67.5: '16.875rem',
        70.5: '17.625rem',
        71: '17.75rem',
        76.5: '19.125rem',
        78.5: '19.625rem',
        82.5: '20.625rem',
        83: '20.75rem',
        160: '40rem',
        245: '61.25rem',
        283.5: '70.875rem',
        307.5: '76.9375rem',
      },
      screens: {
        xl: '1304px',
      },
      'content-visibility': {
        auto: 'auto',
        hidden: 'hidden',
        visible: 'visible',
      },
      backgroundImage: {
        'image-conversation-banner':
          "url('/images/bcg_main_page_conversation_banner.png')",
        'image-lipsync-banner':
          "url('/images/bcg_main_page_lipsync_banner.png')",
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    plugin(function ({ addUtilities, theme }) {
      const newUtilities = {
        '.content-visibility-auto': {
          'content-visibility': theme('content-visibility.auto', 'auto'),
        },
        '.content-visibility-hidden': {
          'content-visibility': theme('content-visibility.hidden', 'hidden'),
        },
        '.content-visibility-visible': {
          'content-visibility': theme('content-visibility.visible', 'visible'),
        },
      };
      addUtilities(newUtilities);
    }),
  ],
} satisfies Config;

export default config;
