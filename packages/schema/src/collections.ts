import { z } from 'zod';
import { ALL_PLATFORMS } from './platforms.js';
import { FEATURE_FLAG_IDS } from './features.js';
import { previewImageSchema } from './common.js';

const platformEnum = z.enum(ALL_PLATFORMS as [string, ...string[]]);

export const COLLECTION_STALE_AFTER_DAYS = 360;

function buildCollectionPickSchema<ImageSchema extends z.ZodType>(imageSchema: ImageSchema) {
    return z.object({
        /** Client id (its directory name under content/clients). */
        client: z.string(),
        /** Short verdict shown as a badge, e.g. "Best overall". */
        label: z.string().max(40).optional(),
        /** One or two sentences summing up the pick. The full review goes in picks/<client>.md. */
        note: z.string().max(300).optional(),
        /** Screenshots from testing, shown above the pick's review. Paths relative to the collection folder. */
        screenshots: z.array(previewImageSchema(imageSchema)).default([]),
    });
}

export type CollectionPick = z.infer<ReturnType<typeof buildCollectionPickSchema<z.ZodString>>>;

function buildCollectionFields<ImageSchema extends z.ZodType>(imageSchema: ImageSchema) {
    return z.object({
        title: z.string().max(80),
        shortDescription: z.string().max(250),
        // Synthesized by the content loader from index.md
        description: z.string(),
        // Synthesized by the content loader from picks/<client>.md, keyed by client id
        pickReviews: z.record(z.string(), z.string()).default({}),

        /** Platforms the collection is about; used to link it from those platform pages. */
        platforms: z.array(platformEnum).default([]),

        dateAdded: z.coerce.date(),
        lastReviewed: z.coerce.date(),
        submittedBy: z.string(),
        /** GitHub usernames of the people who wrote and tested the collection. */
        authors: z.array(z.string()).min(1),

        /** Ordered: the first pick is the top recommendation. */
        picks: z.array(buildCollectionPickSchema(imageSchema)).min(2),
        /** Feature flags shown as columns in the comparison table. */
        compareFeatures: z.array(z.enum(FEATURE_FLAG_IDS)).default([]),
    });
}

export function buildCollectionSchema<ImageSchema extends z.ZodType>(imageSchema: ImageSchema) {
    return buildCollectionFields(imageSchema).superRefine((data, ctx) => {
        const seenClients = new Set<string>();
        data.picks.forEach((pick, index) => {
            if (seenClients.has(pick.client)) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['picks', index, 'client'],
                    message: `Client "${pick.client}" is picked more than once`,
                });
            }
            seenClients.add(pick.client);
        });

        const seenFeatures = new Set<string>();
        data.compareFeatures.forEach((flag, index) => {
            if (seenFeatures.has(flag)) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['compareFeatures', index],
                    message: `Feature "${flag}" is listed more than once`,
                });
            }
            seenFeatures.add(flag);
        });

        for (const clientId of Object.keys(data.pickReviews)) {
            if (!seenClients.has(clientId)) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['pickReviews', clientId],
                    message: `picks/${clientId}.md has no matching entry in picks`,
                });
            }
        }

        const seenAuthors = new Set<string>();
        data.authors.forEach((author, index) => {
            if (seenAuthors.has(author.toLowerCase())) {
                ctx.addIssue({
                    code: 'custom',
                    path: ['authors', index],
                    message: `Author "${author}" is listed more than once`,
                });
            }
            seenAuthors.add(author.toLowerCase());
        });

        if (data.lastReviewed < data.dateAdded) {
            ctx.addIssue({
                code: 'custom',
                path: ['lastReviewed'],
                message: 'lastReviewed cannot be earlier than dateAdded',
            });
        }
    });
}

export const collectionSchema = buildCollectionSchema(z.string());

export type Collection = z.infer<typeof collectionSchema>;

export const collectionMetaSchema = buildCollectionFields(z.string()).omit({
    description: true,
    pickReviews: true,
});

export const IMMUTABLE_COLLECTION_FIELDS = ['dateAdded', 'submittedBy'] as const;
