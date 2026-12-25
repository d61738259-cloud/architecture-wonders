/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        studio: {
          white: '#FCFBF8',      // Pure warm linen
          canvas: '#F6F3EE',     // Warm chalk limestone
          soft: '#EFECE5',       // Soft plaster
          mist: '#E7EEEC',       // Calm botanical sage mist
          stone: '#E8E1D4',      // Travertine
          stoneDark: '#D8CEBE',  // Warm sandstone
          charcoal: '#1D2422',   // Deep warm slate-espresso (not harsh black)
          charcoalLight: '#2A3330',
          muted: '#636866',      // Balanced architectural slate grey
          border: '#E0D9CC',     // Delicate limestone hairline
          borderDark: '#C9C0B0',
          // Brand accents harmonized with Architecture Wonders official logo (NO black & gold!)
          teal: '#204A4D',       // Deep Aegean mineral verdigris
          tealDark: '#163537',   // Deepest botanical slate
          tealLight: '#E8F0EF',  // Soft mineral wash
          coral: '#B46A4E',      // Sun-baked terracotta clay
          coralDark: '#96533A',  // Rich burnt sienna
          coralLight: '#F4E8E2', // Warm blush plaster
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        wideEditorial: '0.14em',
        widestEditorial: '0.24em',
      },
      boxShadow: {
        'subtle': '0 4px 24px rgba(29, 36, 34, 0.04)',
        'card': '0 12px 40px rgba(29, 36, 34, 0.06)',
        'elevated': '0 28px 70px rgba(29, 36, 34, 0.11)',
        'mineral': '0 18px 42px rgba(32, 74, 77, 0.22)',
        'clay': '0 16px 38px rgba(180, 106, 78, 0.24)',
      },
      borderRadius: {
        'arch': '9999px 9999px 0.25rem 0.25rem',
      },
    },
  },
  plugins: [],
};
