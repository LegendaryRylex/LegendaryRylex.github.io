import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const docsDir = new URL('./src/content/docs/', import.meta.url);
const mods = JSON.parse(readFileSync(new URL('./src/mods.json', import.meta.url), 'utf8'));
const documented = mods.filter((mod) => existsSync(new URL(`${mod.slug}`, docsDir)));

const pageCount = (slug) =>
	readdirSync(new URL(`${slug}/`, docsDir), { recursive: true }).filter((file) => /^(?!_).*\.mdx?$/.test(String(file).split(/[\\/]/).pop())).length;

const redirects = Object.assign(
	{},
	...documented.map((mod) => {
		const file = new URL(`${mod.slug}/_redirects.json`, docsDir);
		return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
	}),
);

export default defineConfig({
	site: 'https://legendaryrylex.github.io',
	redirects,
	integrations: [
		starlight({
			title: "Rylex's Mods",
			customCss: ['./src/styles/theme.css'],
			head: [{ tag: 'script', content: readFileSync(new URL('./src/scripts/zoom.js', import.meta.url), 'utf8') }],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/LegendaryRylex' }],
			sidebar: documented.map((mod) =>
				pageCount(mod.slug) === 1
					? { label: mod.name, link: `/${mod.slug}/` }
					: { label: mod.name, collapsed: true, items: [{ autogenerate: { directory: mod.slug } }] },
			),
		}),
	],
});
