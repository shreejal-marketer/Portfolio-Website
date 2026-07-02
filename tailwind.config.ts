import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        brand: '#2563EB',
        secondary: '#06B6D4',
        accent: '#8B5CF6',
        surface: '#F8FAFC',
        muted: '#6B7280',
        success: '#22C55E',
        line: '#E5E7EB'
      },
      fontFamily: { heading: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'], sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: {
        premium: '0 24px 80px rgba(37, 99, 235, 0.10)',
        soft: '0 14px 44px rgba(139, 92, 246, 0.14)'
      },
      borderRadius: { xl: '1rem', '2xl': '1.25rem', '3xl': '1.75rem' }
    }
  },
  plugins: []
};

export default config;
