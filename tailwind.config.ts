import type { Config } from "tailwindcss";
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        asfalto: "#22262B",
        grafite: "#6F757D",
        neblina: "#EDEFF1",
        linha: "#D9DCE0",
        marinho: { DEFAULT: "#1F3B70", claro: "#E4EAF4", escuro: "#14284D" },
        emdia: "#2E7D5B",
        atraso: "#B8432F",
        avencer: "#A8741A",
      },
      fontFamily: { sans: ["Archivo Variable", "Archivo", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
