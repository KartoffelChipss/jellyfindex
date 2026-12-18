import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { serializeReview } from '@/lib/api-serialize';

export const GET: APIRoute = async () => {
    const entries = await getCollection('reviews');
    const reviews = await Promise.all(entries.map(serializeReview));

    return new Response(
        JSON.stringify(
            { generatedAt: new Date().toISOString(), count: reviews.length, reviews },
            null,
            2
        ),
        { headers: { 'Content-Type': 'application/json' } }
    );
};
