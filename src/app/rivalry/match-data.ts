import { Service } from '@angular/core';
import type { Match } from './match';
import { matches } from './matches.data';

@Service()
export class MatchData {
  readonly matches: readonly Match[] = matches;
  readonly featuredMatchIds: readonly string[] = ['london-2012', 'rio-2016', 'birmingham-2018'];
}
