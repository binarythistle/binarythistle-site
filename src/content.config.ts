import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: one Markdown file per post in src/content/blog/.
// A post can also be a folder (src/content/blog/my-post/index.md) so its images sit beside it.
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
	}),
});

// Talks: add an entry to src/data/talks.yaml.
const talks = defineCollection({
	loader: file('src/data/talks.yaml'),
	schema: z.object({
		title: z.string(),
		event: z.string(),
		city: z.string(),
		date: z.coerce.date(),
		description: z.string().optional(),
		slides: z.url().optional(),
		video: z.url().optional(),
	}),
});

// Projects: add an entry to src/data/projects.yaml.
const projects = defineCollection({
	loader: file('src/data/projects.yaml'),
	schema: z.object({
		name: z.string(),
		description: z.string(),
		url: z.url(),
		label: z.string(),
		order: z.number().default(0),
	}),
});

export const collections = { blog, talks, projects };
