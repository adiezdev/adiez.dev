import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
		}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			description: z.string(),
			tech: z.array(z.string()),
			status: z.enum(['publicado', 'en-desarrollo', 'pausado', 'archivado']),
			url: z.string().url().optional(),
			repo: z.string().url().optional(),
			cover: image().optional(),
			// Los destacados salen también en el inicio
			featured: z.boolean().default(false),
			order: z.number().default(99),
		}),
});

export const collections = { blog, projects };
