import { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    DEFAULT_LIST_SORT,
    LIST_SORT_EVENT,
    LIST_SORT_OPTIONS,
    type ListSort as ListSortValue,
} from '@/lib/list-sort';

export function ListSort() {
    const [sort, setSort] = useState<ListSortValue>(DEFAULT_LIST_SORT);

    function update(value: string) {
        const next = value as ListSortValue;
        setSort(next);
        window.dispatchEvent(new CustomEvent<ListSortValue>(LIST_SORT_EVENT, { detail: next }));
    }

    return (
        <Select value={sort} onValueChange={update}>
            <SelectTrigger aria-label="Sort by">
                <ArrowUpDown />
                <SelectValue>
                    {LIST_SORT_OPTIONS.find((option) => option.value === sort)?.label}
                </SelectValue>
            </SelectTrigger>
            <SelectContent>
                {LIST_SORT_OPTIONS.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                        {label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
