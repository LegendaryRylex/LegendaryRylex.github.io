import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const mods = JSON.parse(readFileSync(new URL('./src/mods.json', import.meta.url), 'utf8'));
const documented = mods.filter((mod) => existsSync(new URL(`./src/content/docs/${mod.slug}`, import.meta.url)));

export default defineConfig({
	site: 'https://legendaryrylex.github.io',
	integrations: [
		starlight({
			title: "Rylex's Mods",
			customCss: ['./src/styles/theme.css'],
			head: [{ tag: 'script', content: readFileSync(new URL('./src/scripts/zoom.js', import.meta.url), 'utf8') }],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/LegendaryRylex' }],
			sidebar: documented.map((mod) => ({
				label: mod.name,
				collapsed: true,
				items: [{ autogenerate: { directory: mod.slug } }],
			})),
		}),
	],
});
