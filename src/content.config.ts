import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tools = defineCollection({
  loader: glob({ base: './src/content/tools', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string().min(2),
    summary: z.string().min(25).max(240),
    category: z.enum([
      'Agents & Automation',
      'Developer Tools',
      'Data & Documents',
      'Web & Monitoring',
      'Media & Creative',
      'Learning & Research',
      'Finance',
      '3D & Interactive',
      'Open Source Apps',
    ]),
    url: z.string().url(),
    repository: z.string().url().optional(),
    tags: z.array(z.string()).default([]),
    // Optional editorial signals for agents evaluating user-specific use cases.
    // An empty list means "not yet assessed", not "no requirements/risks".
    useCases: z.array(z.string()).default([]),
    capabilities: z.array(z.string()).default([]),
    requirements: z.array(z.string()).default([]),
    limitations: z.array(z.string()).default([]),
    aliases: z.array(z.string()).default([]),
    resourceType: z.enum([
      'Application',
      'CLI / Developer Tool',
      'Agent Skill',
      'MCP Server',
      'Library / Framework',
      'Directory / Collection',
      'Learning Resource',
      'Project / Demo',
    ]),
    aiInvolvement: z.enum([
      'Core AI',
      'Optional AI',
      'AI ecosystem',
      'No AI required',
      'Unverified',
    ]),
    verification: z.enum(['confirmed', 'unverified']).default('confirmed'),
  }),
});

const prompts = defineCollection({
  loader: glob({ base: './src/content/prompts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(3),
    summary: z.string().min(25).max(240),
    kind: z.enum(['prompt', 'workflow']),
    category: z.enum(['App Promotion', 'Motion Design', 'Video Production', 'Video Editing', 'Agent Skills', 'Game Development']),
    tags: z.array(z.string()).default([]),
    sourceNote: z.string().optional(),
    relatedUrl: z.string().url().optional(),
  }),
});

export const collections = { tools, prompts };
