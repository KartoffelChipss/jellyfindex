import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { Loader } from 'astro/loaders';
import { parse as parseYaml } from 'yaml';

function toRootRelativePath(root: URL, absolutePath: string): string {
    return relative(fileURLToPath(root), absolutePath).split(sep).join('/');
}

export function collectionsLoader(): Loader {
    return {
        name: 'jellyfindex-collections-loader',
        load: async ({
            config,
            store,
            parseData,
            generateDigest,
            renderMarkdown,
            logger,
            watcher,
        }) => {
            const repoRoot = new URL('../../', config.root);
            const collectionsDir = fileURLToPath(new URL('content/collections/', repoRoot));
            if (!existsSync(collectionsDir)) {
                logger.warn(`No collections directory found at ${collectionsDir}`);
                return;
            }

            store.clear();

            const slugs = readdirSync(collectionsDir).filter((name) =>
                statSync(join(collectionsDir, name)).isDirectory()
            );

            for (const slug of slugs) {
                const entryDir = join(collectionsDir, slug);
                const metaPath = join(entryDir, 'meta.yaml');
                const descriptionPath = join(entryDir, 'index.md');

                if (!existsSync(metaPath)) {
                    logger.warn(`Skipping "${slug}": missing meta.yaml`);
                    continue;
                }

                const rawMeta = readFileSync(metaPath, 'utf-8');
                const meta = (parseYaml(rawMeta) ?? {}) as Record<string, unknown>;
                const rawDescription = existsSync(descriptionPath)
                    ? readFileSync(descriptionPath, 'utf-8').trim()
                    : '';

                // Long-form reviews live in picks/<client>.md, one file per pick
                const picksDir = join(entryDir, 'picks');
                const reviewFiles = existsSync(picksDir)
                    ? readdirSync(picksDir).filter((name) => name.endsWith('.md'))
                    : [];
                const pickReviews: Record<string, string> = {};
                let rawReviews = '';
                for (const fileName of reviewFiles) {
                    const reviewPath = join(picksDir, fileName);
                    const rawReview = readFileSync(reviewPath, 'utf-8').trim();
                    rawReviews += rawReview;
                    pickReviews[fileName.slice(0, -'.md'.length)] = (
                        await renderMarkdown(rawReview, { fileURL: pathToFileURL(reviewPath) })
                    ).html;
                    watcher?.add(reviewPath);
                }

                const data = await parseData({
                    id: slug,
                    data: { ...meta, description: rawDescription, pickReviews },
                    filePath: metaPath,
                });

                const rendered = rawDescription
                    ? await renderMarkdown(rawDescription, {
                          fileURL: pathToFileURL(descriptionPath),
                      })
                    : undefined;

                store.set({
                    id: slug,
                    data,
                    body: rawDescription,
                    filePath: toRootRelativePath(config.root, metaPath),
                    digest: generateDigest(rawMeta + rawDescription + rawReviews),
                    rendered,
                });

                watcher?.add(metaPath);
                if (existsSync(descriptionPath)) watcher?.add(descriptionPath);
            }
        },
    };
}
