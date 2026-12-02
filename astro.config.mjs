import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Produktionsadresse. Canonical, Sitemap und Open-Graph-Angaben werden
  // daraus abgeleitet — eine falsche Angabe hier verweist Suchmaschinen auf
  // eine Adresse, unter der die Seite nicht erreichbar ist.
  site: 'https://www.elcon-led.com',
  // Geänderte Projektadressen. GitHub Pages kann keine echten 301-Antworten
  // senden; Astro legt unter der alten Adresse deshalb eine Seite mit
  // Sofort-Weiterleitung und Canonical auf die neue an. Auf Cloudflare Pages
  // greift zusätzlich public/_redirects mit echtem 301.
  redirects: {
    '/projekte/brauerei-almaty-sosnadar-2006/': { status: 301, destination: '/projekte/brauerei-susyndar-almaty-2003/' },
    '/en/projects/brauerei-almaty-sosnadar-2006/': { status: 301, destination: '/en/projects/brauerei-susyndar-almaty-2003/' },
    '/projekte/villa-rublowskoe-schosse-moskau-2005/': { status: 301, destination: '/projekte/villa-rubljowskoje-chaussee-moskau-2005/' },
    '/en/projects/villa-rublowskoe-schosse-moskau-2005/': { status: 301, destination: '/en/projects/villa-rubljowskoje-chaussee-moskau-2005/' },
  },
  integrations: [
    sitemap(),
    tailwind({
      // Das bestehende Design nutzt eigene CSS-Variablen/Klassen (siehe src/styles/global.css).
      // Tailwinds Basis-Reset bleibt deaktiviert, damit sich beide Systeme nicht in die Quere kommen;
      // Tailwind-Utility-Klassen (flex, grid, p-4, ...) stehen für neue Abschnitte trotzdem voll zur Verfügung.
      applyBaseStyles: false,
    }),
  ],
});
