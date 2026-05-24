/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        space: {
          900: '#070B14',
          800: '#0A1020',
          700: '#0F172A',
          600: '#1E293B',
          500: '#334155',
        },
        accent: {
          blue: '#3B82F6',
          cyan: '#22D3EE',
          purple: '#8B5CF6',
        },
        glass: {
          surface: 'rgba(255,255,255,0.08)',
          border: 'rgba(255,255,255,0.12)',
          hover: 'rgba(255,255,255,0.15)',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui'],
        display: ['Inter', 'system-ui'],
      },
    },
  },
  plugins: [],
};
