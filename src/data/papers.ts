import { PAPERS_PART_1, type Paper, type ArticleType } from './papers_part1';
import { PAPERS_PART_2 } from './papers_part2';

export type { Paper, ArticleType };

export const PAPERS: Paper[] = [...PAPERS_PART_1, ...PAPERS_PART_2].sort(
  (a, b) => b.year - a.year || b.idx - a.idx
);
