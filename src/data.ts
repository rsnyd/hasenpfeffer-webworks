import { getCollection } from 'astro:content';
import { showDrafts } from './site.config';

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) => a.data.order - b.data.order;

export const getProjects = async () => (await getCollection('projects')).sort(byOrder);

export const getCaseStudies = async () =>
  (await getCollection('case-studies', (c) => showDrafts || c.data.permission !== 'waiting')).sort(byOrder);

let references: ReturnType<typeof loadReferences> | undefined;
const loadReferences = async () => (await getCollection('references', (r) => r.data.agreed)).sort(byOrder);
export const getReferences = () => (references ??= loadReferences());

export const statusLabel = { planned: 'Planned', 'in progress': 'In progress', built: 'Built' } as const;
