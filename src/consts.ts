/**
 * Loom — single source of truth for site metadata, navigation, and contact.
 * Edit copy here; components read from these constants. See README for the
 * full "how to edit copy" guide.
 */

export const SITE = {
  name: 'Loom',
  /** Used in <title> and as the OG site name. */
  title: 'Loom — Free AI training for women',
  tagline: 'Weaving women back into the future they helped begin.',
  description:
    'Loom equips women with the AI skills, confidence, and career pathways to move from displaced by technology to leading with it — at no cost.',
  /** TODO(team): replace with the live production domain (also set `site` in astro.config.mjs). */
  ogImage: '/og.png',
  locale: 'en',
} as const;

/** In-page anchor navigation. The CTA is rendered separately as a button. */
export const NAV_LINKS = [
  { label: 'The Gap', href: '#gap-stats' },
  { label: 'Pathway', href: '#pathway' },
  { label: 'Mission', href: '#pillars' },
  { label: 'Voices', href: '#voices' },
  { label: 'Partner', href: '#partner' },
] as const;

export const PRIMARY_CTA = { label: 'Start free', href: '#join' } as const;

/** TODO(team): wire to a real form service (Formspree/Tally) before launch. */
export const CONTACT = {
  learners: 'hello@loom.org',
  partners: 'partners@loom.org',
} as const;

/* ── Section content ──────────────────────────────────────────────────────
   TODO(team): VERIFY every statistic and its source before launch — these
   citations are what make the page credible to a funder. */
export const GAP_STATS = [
  {
    value: 29,
    suffix: '%',
    label:
      'of female-dominated occupations are exposed to generative AI — versus 16% of male-dominated ones.',
    source: 'ILO, 2025',
  },
  {
    value: 71,
    suffix: '%',
    label: 'of AI-skilled workers are men. Only 29% are women — a 42-point gap.',
    source: 'Forbes, 2024',
  },
  {
    value: 22,
    suffix: '%',
    label: 'of AI professionals worldwide are women, by UNESCO’s estimate.',
    source: 'UNESCO',
  },
  {
    value: 123,
    suffix: ' yrs',
    label: 'to reach gender parity in AI if current trends continue.',
    source: 'Industry analysis',
  },
] as const;

export const MISSION_PILLARS = [
  {
    name: 'Protect',
    body: 'Reach women in the roles most exposed to automation before displacement happens — clerical, admin, and support work — and give them a path forward.',
  },
  {
    name: 'Empower',
    body: 'Free, practical AI training — from everyday literacy to prompt engineering and technical roles — that turns real skills into real confidence.',
  },
  {
    name: 'Place',
    body: 'Mentorship and direct connections into AI jobs — so women don’t just learn AI, they build careers shaping what comes next.',
  },
] as const;

export const PROGRAM_RUNGS = [
  {
    name: 'AI Literacy',
    body: 'Confidence with everyday AI tools — what they do, how to use them well, and how to make them work for you at your job today.',
  },
  {
    name: 'Prompt Engineering',
    body: 'The in-demand skill of getting reliable, high-quality results from AI systems — a real, hireable craft.',
  },
  {
    name: 'AI Trainer & Builder',
    body: 'Designing, teaching, and building with AI — moving from using the technology to shaping it.',
  },
  {
    name: 'AI Engineer',
    body: 'Technical depth and placement support to step into core AI roles — the rooms where the future is being decided.',
  },
] as const;
