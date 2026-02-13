import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // REEMPLAZA 'nombre-de-tu-repo' CON EL NOMBRE EXACTO QUE PUSISTE EN GITHUB
  base: "/Portfolio-Immanol/",
})
