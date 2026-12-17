import type { CollectionEntry } from 'astro:content';
import { compareSortKeys, DEFAULT_LIST_SORT, type SortKeys } from '@/lib/list-sort';
import { getRepoStats } from '@/lib/repo-stats';

type ListEntry =
    CollectionEntry<'clients'> | CollectionEntry<'plugins'> | CollectionEntry<'themes'>;

export function getSortKeys(entry: ListEntry): SortKeys {
    const stats = getRepoStats(entry.collection, entry.id);
    return {
        name: entry.data.name,
        stars: stats?.stars ?? -1,
        updated: stats?.lastActivity ? new Date(stats.lastActivity).getTime() : 0,
        added: entry.data.dateAdded.getTime(),
    };
}

export function sortEntries<T extends ListEntry>(entries: T[]): T[] {
    return entries
        .map((entry) => ({ entry, keys: getSortKeys(entry) }))
        .sort((a, b) => compareSortKeys(a.keys, b.keys, DEFAULT_LIST_SORT))
        .map(({ entry }) => entry);
}
