import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { ALL_PLATFORMS, labelForPlatform, type Platform } from '@jellyfindex/schema';
import { renderOgImage, type OgImageOptions } from '@/lib/og-image';

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

export const getStaticPaths = (async () => {
    const [clients, plugins, themes, collections] = await Promise.all([
        getCollection('clients'),
        getCollection('plugins'),
        getCollection('themes'),
        getCollection('collections'),
    ]);
    const active = <T extends { data: { abandoned?: boolean } }>(entries: T[]) =>
        entries.filter((entry) => !entry.data.abandoned);

    const pages: { path: string; options: OgImageOptions }[] = [
        {
            path: 'default',
            options: {
                kind: 'page',
                title: 'Jellyfin clients, plugins and themes',
                subtitle: `A community-maintained directory of ${plural(active(clients).length, 'client')}, ${plural(active(plugins).length, 'plugin')} and ${plural(active(themes).length, 'theme')}.`,
            },
        },
        {
            path: 'clients',
            options: {
                kind: 'page',
                eyebrow: 'Directory',
                title: 'Jellyfin Clients',
                subtitle: `Compare ${plural(active(clients).length, 'Jellyfin app')} for every platform, from phones to TVs and consoles.`,
            },
        },
        {
            path: 'plugins',
            options: {
                kind: 'page',
                eyebrow: 'Directory',
                title: 'Jellyfin Plugins',
                subtitle: `Browse ${plural(active(plugins).length, 'server plugin')} to extend your Jellyfin media server.`,
            },
        },
        {
            path: 'themes',
            options: {
                kind: 'page',
                eyebrow: 'Directory',
                title: 'Jellyfin Themes',
                subtitle: `Restyle the Jellyfin web interface with ${plural(active(themes).length, 'custom theme')}.`,
            },
        },
        {
            path: 'platforms',
            options: {
                kind: 'page',
                eyebrow: 'Directory',
                title: 'Jellyfin clients by platform',
                subtitle: 'Find the right Jellyfin app for your phone, TV, console or desktop.',
            },
        },
    ];

    pages.push({
        path: 'collections',
        options: {
            kind: 'page',
            eyebrow: 'Collections',
            title: 'Curated Jellyfin client picks',
            subtitle: 'Hand-picked comparisons for a specific device or use case.',
        },
    });
    for (const collection of collections) {
        pages.push({
            path: `collections/${collection.id}`,
            options: {
                kind: 'page',
                eyebrow: 'Collection',
                title: collection.data.title,
                subtitle: collection.data.shortDescription,
            },
        });
    }

    for (const platform of ALL_PLATFORMS as Platform[]) {
        const count = active(clients).filter((entry) =>
            entry.data.platforms.includes(platform)
        ).length;
        if (count === 0) continue;
        const label = labelForPlatform(platform);
        pages.push({
            path: `platforms/${platform}`,
            options: {
                kind: 'page',
                eyebrow: 'Platform',
                title: `Jellyfin clients for ${label}`,
                subtitle: `${plural(count, 'Jellyfin client')} available on ${label}.`,
            },
        });
    }

    for (const entry of [...clients, ...plugins, ...themes]) {
        pages.push({
            path: `${entry.collection}/${entry.id}`,
            options: {
                kind: 'entry',
                collection: entry.collection,
                id: entry.id,
                name: entry.data.name,
                developerName: entry.data.developerName,
                shortDescription: entry.data.shortDescription,
            },
        });
    }

    return pages.map(({ path, options }) => ({ params: { path }, props: { options } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ options: OgImageOptions }> = async ({ props }) => {
    const png = await renderOgImage(props.options);
    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
