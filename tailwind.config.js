/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // opcional, por si luego quieres tema oscuro
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",  // cubre src/app, src/components, etc.
    "./app/**/*.{js,ts,jsx,tsx,mdx}",  // por si NO usas src/ y tienes /app a nivel raíz
  ],
  theme: {
    container: { center: true, padding: "1rem" }, // útil para layouts responsivos
    extend: {
      colors: {
        // Nueva paleta sugerida
        "primary": "#01c4e7",         // turquesa (CTA principal)
        "secondary": "#e6007e",       // fucsia (acentos)
        "neutral-dark": "#3c3c3b",    // texto principal/oscuro
        "neutral-light": "#01c4e7",   // fondos claros (ajuste solicitado)
        "bg-white": "#ffffff",
        "accent-yellow": "#ffff00",
        // Compatibilidad con nombres previos en el código
        "primary-black": "#3c3c3b",
        "primary-gray": "#01c4e7",
        "primary-blue": "#01c4e7",
        "primary-turquoise": "#01c4e7",
        "primary-pink": "#e6007e",
        "primary-yellow": "#ffff00",
      },
      // Expone Montserrat desde variable CSS
      fontFamily: {
        sans: ["var(--font-montserrat)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        blob: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(20px,-20px) scale(1.05)" },
          "66%": { transform: "translate(-10px,10px) scale(0.95)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        blob: "blob 12s infinite",
        marquee: "marquee 20s linear infinite",
      },
    },
  },
  plugins: [],
};

