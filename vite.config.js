import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Netlify serves the site from the domain root, while GitHub Pages serves
// project sites at username.github.io/repo-name/. Netlify sets NETLIFY=true
// during its builds, so pick the right asset base for each host.
const base = process.env.NETLIFY ? '/' : '/Power_Outage_Tracker/';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  base,
});
