import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteMeta } from '../data/site';
import { isPublishedNote, noteSlug, noteUrl, sortNotesNewestFirst } from '../lib/notes';

// Summary of the site for AI assistants and answer engines (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const notes = (await getCollection('notes')).filter(isPublishedNote).sort(sortNotesNewestFirst);
  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const url = (path: string) => new URL(path, siteMeta.url).toString();

  const lines = [
    `# ${siteMeta.name}`,
    '',
    `> ${siteMeta.bio}`,
    '',
    siteMeta.description,
    '',
    `- Role: ${siteMeta.shortTitle}`,
    `- Based in: ${siteMeta.country} (remote, open to relocation)`,
    `- Founder & CTO of Ordr.now: ${siteMeta.ordrNow.url}`,
    `- Open to: staff-level AI-native product and platform engineering roles, and selective consulting`,
    `- Contact: ${url('/contact/')}`,
    `- LinkedIn: ${siteMeta.linkedin}`,
    `- GitHub: ${siteMeta.github}`,
    `- CV (PDF): ${url(siteMeta.cvUrl)}`,
    '',
    '## Notes',
    '',
    ...notes.map((entry) => `- [${entry.data.title}](${url(`/notes/${noteSlug(entry)}.md`)}): ${entry.data.summary} Web page: ${url(noteUrl(entry))}`),
    '',
    '## Work',
    '',
    ...work.map((entry) => `- [${entry.data.title}](${url(`/work/${entry.id}/`)}): ${entry.data.role}, ${entry.data.timeframe}. ${entry.data.summary}`),
    '',
    '## Pages',
    '',
    `- [Approach](${url('/ai-native-engineering/')}): how I run governed agentic engineering, from product intent to verified release.`,
    `- [Now](${url('/now/')}): what I am working on at the moment.`,
    `- [RSS feed](${url('/rss.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
