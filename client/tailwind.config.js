/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        barra: "#1e1f22",
        panel: "#2b2d31",
        fondo: "#313338",
        realce: "#3b3d44",
        linea: "#414349",
        titulo: "#f2f3f5",
        cuerpo: "#dbdee1",
        tenue: "#b0b4bc",
        accion: {DEFAULT: "#5865f2", fuerte: "#4752c4", claro: "#b4bcff"},
        marca: "#f6e58d",
        ok: "#57d28f",
        espera: "#f5bd4f",
        peligro: {DEFAULT: "#c9303a", fuerte: "#a5262f", claro: "#ff9ea2"},
      },
    },
  },
}
