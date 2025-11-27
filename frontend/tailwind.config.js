module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: '#a2af7f',       // Le vert clair (Graine)
        secondary: '#3e5c45',     // Le vert foncé (Action)
        background: '#f5f3eb',    // Le beige (Fond)
        surface: '#ffffff',       // Le blanc (Cartes)
        text: '#333333',          // Texte principal
        'text-light': '#666666',  // Texte secondaire
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        subheading: ['Lora', 'serif'],
        body: ['Lato', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1.5rem',
        screens: {
          lg: '1124px',
          xl: '1124px',
        },
      }
    },
  },
  plugins: [],
}