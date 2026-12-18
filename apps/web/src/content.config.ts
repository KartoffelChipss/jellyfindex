import { defineCollection } from 'astro:content';
import {
    buildClientSchema,
    buildCollectionSchema,
    buildPluginSchema,
    buildThemeSchema,
} from '@jellyfindex/schema';
import { clientsLoader } from './content/loaders/clients.js';
import { collectionsLoader } from './content/loaders/collections.js';
import { pluginsLoader } from './content/loaders/plugins.js';
import { themesLoader } from './content/loaders/themes.js';

const clients = defineCollection({
    loader: clientsLoader(),
    schema: ({ image }) => buildClientSchema(image()),
});

const plugins = defineCollection({
    loader: pluginsLoader(),
    schema: ({ image }) => buildPluginSchema(image()),
});

const themes = defineCollection({
    loader: themesLoader(),
    schema: ({ image }) => buildThemeSchema(image()),
});

const collections_ = defineCollection({
    loader: collectionsLoader(),
    schema: ({ image }) => buildCollectionSchema(image()),
});

export const collections = { clients, plugins, themes, collections: collections_ };
