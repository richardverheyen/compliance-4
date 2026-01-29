import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // App build (entry is `index.html` → `/src/main.jsx`).
})