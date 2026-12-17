import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { root } from 'astro:config/server';
import sharp from 'sharp';
import { parse as parseYaml } from 'yaml';

export type LogoCollection = 'clients' | 'plugins';

const MIN_TILE_COVERAGE = 0.8;
const SAMPLE_SIZE = 64;

const cache = new Map<string, Promise<boolean>>();

async function measure(collection: LogoCollection, id: string): Promise<boolean> {
    const entryDir = new URL(`../../content/${collection}/${id}/`, root);
    const meta = parseYaml(readFileSync(new URL('meta.yaml', entryDir), 'utf-8'));

    const alpha = await sharp(fileURLToPath(new URL(meta.logo, entryDir)))
        .resize(SAMPLE_SIZE, SAMPLE_SIZE, { fit: 'contain', background: '#0000' })
        .ensureAlpha()
        .extractChannel('alpha')
        .raw()
        .toBuffer();
    const opaque = alpha.reduce((count, value) => count + (value > 127 ? 1 : 0), 0);
    return opaque / alpha.length < MIN_TILE_COVERAGE;
}

export function isBareLogo(collection: LogoCollection, id: string): Promise<boolean> {
    const key = `${collection}/${id}`;
    let result = cache.get(key);
    if (!result) {
        result = measure(collection, id);
        cache.set(key, result);
    }
    return result;
}
