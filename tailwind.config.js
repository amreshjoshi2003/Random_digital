/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors:{
         primary: 'var(--primary-background-color)',
        secondary: 'var(--secondary-background-color)',
        
      },
      boxShadow: {
        custom:
          "rgba(0, 0, 0, 0.4) 0px 2px 4px, rgba(0, 0, 0, 0.3) 0px 7px 13px -3px, rgba(0, 0, 0, 0.2) 0px -3px 0px inset",
          "custom-shadow": "rgba(0, 0, 0, 0.3) 0px 19px 38px, rgba(0, 0, 0, 0.22) 0px 15px 12px",
          "orange": "0px 0px 96px -15px rgba(255,107,0,1)",
          "blue": "0px 0px 96px -15px rgba(59,130,246,1)",
          "green": "0px 0px 96px -15px rgba(0,215,34,1)"
      },
      dropShadow: {
        'custom': 
          "10px 10px 5px 0px rgba(0,0,0,0.75);"
      
      },
    },
  },
  plugins: [],
};
