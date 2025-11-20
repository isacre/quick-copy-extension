import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';
import { copyFileSync, existsSync, mkdirSync } from 'fs';

// Plugin para copiar manifest.json e ícones após o build
const copyManifestPlugin = () => {
  return {
    name: 'copy-manifest',
    closeBundle() {
      const manifestPath = resolve(__dirname, 'manifest.json');
      const distManifestPath = resolve(__dirname, 'dist/manifest.json');
      if (existsSync(manifestPath)) {
        copyFileSync(manifestPath, distManifestPath);
      }

      // Copiar pasta icons
      const iconsDir = resolve(__dirname, 'icons');
      const distIconsDir = resolve(__dirname, 'dist/icons');
      if (existsSync(iconsDir)) {
        mkdirSync(distIconsDir, { recursive: true });
        const iconFiles = ['icon16.png', 'icon48.png', 'icon128.png'];
        iconFiles.forEach((icon) => {
          const iconPath = resolve(iconsDir, icon);
          const distIconPath = resolve(distIconsDir, icon);
          if (existsSync(iconPath)) {
            copyFileSync(iconPath, distIconPath);
          }
        });
      }
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), copyManifestPlugin()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'popup.html'),
      },
    },
  },
});
