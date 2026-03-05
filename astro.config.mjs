import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://utahsmovingandstorage.com',
  integrations: [
    react(),
    tailwind(),
    sitemap(),
  ],
  redirects: {
    '/residential/': '/services/residential-moving/',
    '/long-distance/': '/services/long-distance-moving/',
    '/commercial/': '/services/commercial-moving/',
    '/packing/': '/services/packing-services/',
    '/draper-utah-moving-company/': '/service-areas/draper/',
    '/lehi-utah-moving-company/': '/service-areas/lehi/',
    '/orem-utah-moving-company/': '/service-areas/orem/',
    '/provo-utah-moving-company/': '/service-areas/provo/',
    '/salt-lake-city-utah-moving-company/': '/service-areas/salt-lake-city/',
    '/sandy-utah-moving-company/': '/service-areas/sandy/',
    '/saratoga-springs-utah-moving-company/': '/service-areas/saratoga-springs/',
    '/spanish-fork-utah-moving-company/': '/service-areas/spanish-fork/',
    '/park-city-utah-moving-company/': '/service-areas/park-city/',
    '/west-jordan-utah-moving-company/': '/service-areas/west-jordan/',
    '/logan-utah-moving-company/': '/service-areas/logan/',
    '/locations-served/': '/service-areas/',
  },
});
