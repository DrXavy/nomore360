import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: '#123047', teal: '#2A9D8F', sage: '#DDEEE8', gold: '#D8A94A', cream: '#FAF8F3', ink: '#1F2933'
      },
      boxShadow: { soft: '0 14px 40px rgba(18,48,71,.10)' }
    }
  },
  plugins: []
};
export default config;
