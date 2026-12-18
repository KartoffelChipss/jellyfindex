import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { serializeCollection } from '@/lib/api-serialize';

export const GET: APIRoute = async () => {
    const entries = await getCollection('collections');
    const collections = await Promise.all(entries.map(serializeCollection));

    return new Response(
        JSON.stringify(
            { generatedAt: new Date().toISOString(), count: collections.length, collections },
            null,
            2
        ),
        { headers: { 'Content-Type': 'application/json' } }
    );
};
