import {
    DEFAULT_LIST_FILTERS,
    LIST_FILTERS_EVENT,
    type ListFiltersState,
} from '@/components/ListFilters';

export function initListFilter(grid: HTMLElement | null, noun: string) {
    const input = document.querySelector<HTMLInputElement>('#search');
    const emptyState = document.querySelector<HTMLParagraphElement>('#empty-state');
    const resultCount = document.querySelector<HTMLParagraphElement>('#result-count');
    const cards = grid ? (Array.from(grid.children) as HTMLElement[]) : [];

    let filters: ListFiltersState = DEFAULT_LIST_FILTERS;

    function applyFilters() {
        const query = input?.value.trim().toLowerCase() ?? '';
        let visibleCount = 0;
        for (const card of cards) {
            const matchesSearch = card.dataset.search?.includes(query) ?? true;
            const isAbandoned = card.dataset.abandoned === 'true';
            const isBeta = card.dataset.beta === 'true';
            const isOpenSource = card.dataset.openSource === 'true';
            const aiUsage = card.dataset.aiUsage as keyof ListFiltersState['aiUsage'] | undefined;

            const matchesFilters =
                (!filters.hideAbandoned || !isAbandoned) &&
                (!filters.hideBeta || !isBeta) &&
                (!filters.openSourceOnly || isOpenSource) &&
                (!aiUsage || filters.aiUsage[aiUsage]);

            const visible = matchesSearch && matchesFilters;
            card.classList.toggle('hidden', !visible);
            if (visible) visibleCount++;
        }
        emptyState?.classList.toggle('hidden', visibleCount !== 0);
        if (resultCount) {
            resultCount.textContent = `${visibleCount} ${noun}${visibleCount === 1 ? '' : 's'}`;
        }
    }

    input?.addEventListener('input', applyFilters);
    window.addEventListener(LIST_FILTERS_EVENT, (event) => {
        filters = (event as CustomEvent<ListFiltersState>).detail;
        applyFilters();
    });

    applyFilters();
}
