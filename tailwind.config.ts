import type { Config } from 'tailwindcss';
import { designConfig } from './src/design.config';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary:         designConfig.colors.primary,
        'primary-light': designConfig.colors.primaryLight,
        'primary-dark':  designConfig.colors.primaryDark,
        secondary:       designConfig.colors.secondary,
        accent:          designConfig.colors.accent,
        background:      designConfig.colors.background,
        surface:         designConfig.colors.surface,
        'surface-dark':  designConfig.colors.surfaceDark,
        'text-primary':  designConfig.colors.textPrimary,
        'text-secondary':designConfig.colors.textSecondary,
        'text-light':    designConfig.colors.textLight,
        border:          designConfig.colors.border,
      },
      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body:    ['Plus Jakarta Sans', 'sans-serif'],
      },
      animation: {
        'float-slow':    'float-slow 8s ease-in-out infinite',
        'clip-wipe':     'clipWipe 0.6s cubic-bezier(0.4,0,0.2,1) forwards',
        'ring-scale-in': 'ringScaleIn 0.8s ease-out forwards',
        'glow-breathe':  'glowBreathe 8s ease-in-out infinite',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        clipWipe: {
          '0%':   { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0% 0 0)' },
        },
        ringScaleIn: {
          '0%':   { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)',   opacity: '1' },
        },
        glowBreathe: {
          '0%, 100%': { transform: 'scale(0.95)', opacity: '0.15' },
          '50%':      { transform: 'scale(1.05)', opacity: '0.25' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
