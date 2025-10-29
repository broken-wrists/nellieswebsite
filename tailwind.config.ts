import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#198754',
        primaryDark: '#0F5132',
        primaryLight: '#D1E7DD',
        accentBg: '#F0FFF4',
        mintBg: '#E9F8EF',
        butter: '#FFF5CC',
        peachAccent: '#FFE8D6',
        tealAccent: '#2CA58D',
        sunrise: '#FFB677',
        mint: '#A6F0C6',
        coral: '#FF8FA3',
        peach: '#FFE2B8',
        lagoon: '#80D8FF',
        lilac: '#DCC7FF'
      },
      fontFamily: {
        serif: ['"Times New Roman"', 'Times', 'serif']
      },
      boxShadow: {
        card: '0 10px 30px rgba(15, 81, 50, 0.12)'
      }
    }
  },
  plugins: []
};

export default config;
