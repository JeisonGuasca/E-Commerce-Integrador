/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors:{
        primary: { // french-gray
    '50': '#f6f6f7',
    '100': '#eeeff1',
    '200': '#dfe1e6',
    '300': '#cccdd5',
    '400': '#b9bac6',
    '500': '#a2a2b2',
    '600': '#8d8c9f',
    '700': '#7a7989',
    '800': '#646370',
    '900': '#53535c',
    '950': '#313036',
},

secondary: { //opal
    '50': '#f4f7f6',
    '100': '#e2ebe9',
    '200': '#c8d9d6',
    '300': '#aec6c2',
    '400': '#759b95',
    '500': '#5a807a',
    '600': '#4d6d6a',
    '700': '#435b59',
    '800': '#3c4e4d',
    '900': '#354444',
    '950': '#202b2c',
},

      }
    },
  },
  plugins: [],
}

