import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import type { Match, MatchSelection } from '../match';

@Component({
  selector: 'app-featured-matches',
  imports: [DatePipe],
  templateUrl: './featured-matches.html',
})
export class FeaturedMatches {
  readonly matches = input.required<readonly Match[]>();
  readonly matchSelected = output<MatchSelection>();

  protected readonly titles: Readonly<Record<string, string>> = {
    'london-2012': 'London · a final-game finish',
    'rio-2016': 'Rio · the answer back',
    'birmingham-2018': 'Birmingham · one last meeting',
  };

  protected gameScore(match: Match): string {
    const lee = match.games.filter((game) => game.lee > game.lin).length;
    return `Lee ${lee} — ${match.games.length - lee} Lin`;
  }
}
