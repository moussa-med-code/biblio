export const CATEGORIES = ['Roman', 'Science', 'Informatique', 'Histoire'] as const;
export type Category = (typeof CATEGORIES)[number];