import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      seoTitle: z.string().optional(),
      description: z.string(),
      lang: z.enum(['lv', 'ru', 'en']),
      keyword: z.string(),
      category: z.string(),
      readTime: z.string(),
      pubDate: z.string(),
      modDate: z.string(),
      authorName: z.string(),
      authorRole: z.string(),
      heroImage: image(),
      heroAlt: z.string(),
      heroCaption: z.string(),
      quickSummary: z.string(),
      takeaways: z.array(z.string()).min(3).max(5),
      feedsPillar: z.string(),
      faqs: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          })
        )
        .min(4),
    }),
});

export const collections = { guides };
