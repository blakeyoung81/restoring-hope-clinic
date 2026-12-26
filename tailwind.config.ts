import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
  	extend: {
  		colors: {
        brand: {
          dark: '#1f3352',
          primary: '#34527d',
          light: '#e8ecf0',
          muted: '#7f97b5'
        },
        paper: 'hsl(var(--paper))',
        night: '#16233a',
        cream: '#efe7d8',
        lantern: { DEFAULT: '#f0b266', light: '#ffd9a6', deep: '#a85a12' },
        // The default hues, retuned to the crag painting: warm stone greys,
        // dusk blue, Ozark pine, twilight plum and lantern amber.
        gray: {
          50: '#f8f4ec', 100: '#f0eadf', 200: '#e3dacb', 300: '#cfc4b2', 400: '#8f887c',
          500: '#6b6860', 600: '#515560', 700: '#3b4353', 800: '#253147', 900: '#16233a', 950: '#0e1728',
        },
        blue: {
          50: '#eef1f4', 100: '#dfe6ee', 200: '#c6d2e0', 300: '#a3b5cb', 400: '#7f97b5',
          500: '#4f6d97', 600: '#34527d', 700: '#284166', 800: '#1f3352', 900: '#1a2a45', 950: '#131f34',
        },
        green: {
          50: '#eef2ea', 100: '#dfe8d9', 200: '#c5d5bd', 300: '#a0b896', 400: '#7a9871',
          500: '#577a53', 600: '#41613f', 700: '#344e33', 800: '#2a3f2a', 900: '#223323', 950: '#152115',
        },
        purple: {
          50: '#f5eff1', 100: '#ecdfe4', 200: '#dcc5ce', 300: '#c3a0ae', 400: '#a67a8b',
          500: '#8a5c70', 600: '#70485a', 700: '#5b3a49', 800: '#49303c', 900: '#3a2731', 950: '#24171e',
        },
        orange: {
          50: '#fdf4e7', 100: '#fae6cb', 200: '#f5d0a0', 300: '#f0b266', 400: '#e6993f',
          500: '#d9822b', 600: '#a85a12', 700: '#8a4911', 800: '#6e3b13', 900: '#5a3113', 950: '#331a08',
        },
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		fontFamily: {
  			sans: [
  				'var(--font-sans)',
  				'system-ui',
  				'sans-serif'
  			],
  			display: [
  				'var(--font-display)',
  				'Georgia',
  				'serif'
  			]
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require('tailwindcss-animate')],
}

export default config 