import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { siteMeta } from '../../data/site';
import { isPublishedNote, noteSlug, noteUrl, type NoteEntry } from '../../lib/notes';

// Plain Markdown copy of each published note, for AI tools and readers that prefer text.
export const getStaticPaths: GetStaticPaths = async () => {
  const notes = (await getCollection('notes')).filter(isPublishedNote);
  return notes.map((entry) => ({ params: { slug: noteSlug(entry) }, props: { entry } }));
};

export const GET: APIRoute = ({ props }) => {
  const entry = props.entry as NoteEntry;
  const published = entry.data.publishedDate.toISOString().slice(0, 10);
  const updated = entry.data.updatedDate?.toISOString().slice(0, 10);
  const body = (entry.body ?? '').replace(/\]\((\/[^)]*)\)/g, (_, href) => `](${siteMeta.url}${href})`);
  const text = [
    `# ${entry.data.title}`,
    '',
    `> ${entry.data.description}`,
    '',
    `- Author: ${siteMeta.name} (${siteMeta.url}/)`,
    `- Canonical: ${new URL(noteUrl(entry), siteMeta.url).toString()}`,
    `- Published: ${published}${updated ? `, updated ${updated}` : ''}`,
    '',
    body.trim(),
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
