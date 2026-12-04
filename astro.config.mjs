// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://astro.build/config
// Production domain configured for SEO and sitemap generation.
// SITE_ORIGIN lets the same source deploy to a free host (sayps.github.io) with
// correct canonicals, instead of shipping canonicals that point somewhere else.
const siteOrigin = process.env.SITE_ORIGIN || 'https://snapgrid.app';

export default defineConfig({
  site: siteOrigin,
  server: {
    allowedHosts: ['.trycloudflare.com', '.loca.lt', '.serveo.net', '.serveousercontent.com', '.tunnelmole.net', '.lhr.life', '.pinggy.link', '.ts.net']
  },
  preview: {
    allowedHosts: ['.trycloudflare.com', '.loca.lt', '.serveo.net', '.serveousercontent.com', '.tunnelmole.net', '.lhr.life', '.pinggy.link', '.ts.net']
  },
  vite: {
    plugins: [
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
        devOptions: {
          enabled: true,
          type: 'module'
        },
        manifest: {
          name: 'SnapGrid - Photo Booth',
          short_name: 'SnapGrid',
          description: 'Create beautiful photo strips with filters, stickers, and frames',
          theme_color: '#06b6d4',
          background_color: '#ffffff',
          display: 'standalone',
          orientation: 'portrait',
          scope: '/',
          start_url: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any maskable'
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any maskable'
            }
          ]
        }
      })
    ]
  }
});