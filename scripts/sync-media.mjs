import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const modsRoot = process.env.MODS_ROOT ?? join(root, '..', 'Mods');
const mods = JSON.parse(readFileSync(join(root, 'src', 'mods.json'), 'utf8'));
const maxWidth = 1600;

let written = 0;
for (const mod of mods) {
	const source = join(modsRoot, mod.media, 'media');
	if (!existsSync(source)) continue;
	const target = join(root, 'public', 'media', mod.slug);
	rmSync(target, { recursive: true, force: true });
	mkdirSync(target, { recursive: true });
	for (const file of readdirSync(source)) {
		if (!/\.(png|jpe?g)$/i.test(file)) continue;
		const image = sharp(join(source, file));
		await image.clone()
			.resize({ width: maxWidth, withoutEnlargement: true })
			.webp({ quality: 86 })
			.toFile(join(target, `${parse(file).name}.webp`));
		written++;
		mkdirSync(join(target, 'full'), { recursive: true });
		await image.clone().webp({ quality: 90 }).toFile(join(target, 'full', `${parse(file).name}.webp`));
	}
	for (const file of readdirSync(source)) {
		if (!/\.gif$/i.test(file)) continue;
		copyFileSync(join(source, file), join(target, file));
		written++;
	}
}
console.log(`media: wrote ${written} images`);
