export const LIST_SORT_OPTIONS = [
    { value: 'stars', label: 'Most stars' },
    { value: 'updated', label: 'Last updated' },
    { value: 'added', label: 'Recently added' },
    { value: 'name', label: 'Alphabetical' },
] as const;

export type ListSort = (typeof LIST_SORT_OPTIONS)[number]['value'];

export const DEFAULT_LIST_SORT: ListSort = 'stars';

export const LIST_SORT_EVENT = 'jf:sort-change';

export interface SortKeys {
    name: string;
    /** -1 when the entry has no known repository, so it sorts after repos with 0 stars. */
    stars: number;
    /** Epoch milliseconds, 0 when unknown. */
    updated: number;
    /** Epoch milliseconds. */
    added: number;
}

export function compareSortKeys(a: SortKeys, b: SortKeys, sort: ListSort): number {
    const byName = a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
    return sort === 'name' ? byName : b[sort] - a[sort] || byName;
}

export function initListSort(grid: HTMLElement | null) {
    if (!grid) return;
    const cards = (Array.from(grid.children) as HTMLElement[]).map((element) => ({
        element,
        keys: JSON.parse(element.dataset.sortKeys ?? '{}') as SortKeys,
    }));

    window.addEventListener(LIST_SORT_EVENT, (event) => {
        const sort = (event as CustomEvent<ListSort>).detail;
        cards.sort((a, b) => compareSortKeys(a.keys, b.keys, sort));
        grid.append(...cards.map(({ element }) => element));
    });
}
