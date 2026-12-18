import type { CollectionEntry } from 'astro:content';
import { getCollection, getEntry } from 'astro:content';
import { COLLECTION_STALE_AFTER_DAYS, FEATURE_FLAG_MAP } from '@jellyfindex/schema';

type Pick = CollectionEntry<'collections'>['data']['picks'][number];
export type ResolvedPick = Pick & { entry: CollectionEntry<'clients'> };

export async function resolvePicks(
    collection: CollectionEntry<'collections'>
): Promise<ResolvedPick[]> {
    const resolved = await Promise.all(
        collection.data.picks.map(async (pick) => {
            const entry = await getEntry('clients', pick.client);
            return entry ? { ...pick, entry } : undefined;
        })
    );
    return resolved.filter((pick) => pick !== undefined);
}

export async function getSortedCollections() {
    const collections = await getCollection('collections');
    return collections.toSorted(
        (a, b) => b.data.lastReviewed.getTime() - a.data.lastReviewed.getTime()
    );
}

export async function collectionsFeaturingClient(clientId: string) {
    return (await getSortedCollections()).filter((collection) =>
        collection.data.picks.some((pick) => pick.client === clientId)
    );
}

export async function collectionsForPlatform(platform: string) {
    return (await getSortedCollections()).filter((collection) =>
        collection.data.platforms.includes(platform)
    );
}

export function isStale(lastReviewed: Date, now = new Date()): boolean {
    const ageDays = (now.getTime() - lastReviewed.getTime()) / 86_400_000;
    return ageDays > COLLECTION_STALE_AFTER_DAYS;
}

export type FeatureSupport = 'yes' | 'no' | 'unknown' | 'n/a';

export function featureSupport(
    client: CollectionEntry<'clients'>['data'],
    flag: string
): FeatureSupport {
    const def = FEATURE_FLAG_MAP.get(flag);
    if (def?.platforms?.length && !def.platforms.some((p) => client.platforms.includes(p))) {
        return 'n/a';
    }
    const value = (client.features as Record<string, boolean | undefined>)[flag];
    if (value === true) return 'yes';
    if (value === false) return 'no';
    return 'unknown';
}

export const PRICING_SHORT_LABELS = {
    free: 'Free',
    freemium: 'Freemium',
    subscription: 'Subscription',
    'one-time-purchase': 'One-time',
} as const;
