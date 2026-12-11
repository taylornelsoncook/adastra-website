import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog posts and newsletter issues. One Markdown file per post in src/content/posts/.
// The file name becomes the URL: src/content/posts/speed-for-youth.md -> /blog/speed-for-youth/
// Set draft: true to keep a post off the site until it is approved.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(), // one or two sentences; used for Google and the post card
    date: z.coerce.date(),
    type: z.enum(['blog', 'newsletter']).default('blog'),
    author: z.string().default('Taylor Nelson-Cook'),
    image: z.string().optional(), // e.g. /photos/sled-drill.webp
    imageAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
