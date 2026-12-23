// The guide in reading order for a beginner: understand yourself and people,
// rehearse the situations you avoid, then go deeper into the advanced curriculum.
export interface Part {
  id: string;
  label: string;
  title: string;
  blurb: string;
  slugs: string[];
}

export const parts: Part[] = [
  {
    id: 'foundations',
    label: 'Part I',
    title: 'Foundations',
    blurb: 'The knowledge chapters. Read one, run a one-week drill from it, then move on.',
    slugs: ['mind', 'people', 'body-signals', 'brain', 'culture', 'power', 'shadow'],
  },
  {
    id: 'playbooks',
    label: 'Part II',
    title: 'Playbooks',
    blurb: 'The exact words for real situations. Jump straight to the one you avoid most.',
    slugs: ['scenarios', 'dating', 'voice-speech', 'presence-style', 'self-resilience', 'social-awareness'],
  },
  {
    id: 'advanced',
    label: 'Part III',
    title: 'The advanced curriculum',
    blurb: 'Attention, trust, persuasion, leadership, money and institutions — for when the basics are running.',
    slugs: ['attention', 'trust', 'persuasion-sale', 'the-methods', 'leadership-office', 'social-capital', 'body-courage', 'world-money', 'selection-reversed', 'the-architecture'],
  },
];
