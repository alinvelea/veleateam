import { CONTRIBUTIONS_PART_1, type ContributedPaper } from './contributions_part1';
import { CONTRIBUTIONS_PART_2 } from './contributions_part2';

export type { ContributedPaper };

export const CONTRIBUTIONS: ContributedPaper[] = [
  ...CONTRIBUTIONS_PART_1,
  ...CONTRIBUTIONS_PART_2,
].sort((a, b) => b.year - a.year || b.idx - a.idx);
