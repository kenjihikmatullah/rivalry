import { Component, computed, inject, signal } from '@angular/core';
import { FeaturedMatches } from './rivalry/featured-matches/featured-matches';
import { HeadToHead } from './rivalry/head-to-head/head-to-head';
import { MatchArchive } from './rivalry/match-archive/match-archive';
import { MatchData } from './rivalry/match-data';
import { MatchDialog } from './rivalry/match-dialog/match-dialog';
import type { Match, MatchSelection } from './rivalry/match';
import { RivalryHero } from './rivalry/rivalry-hero/rivalry-hero';

@Component({
  selector: 'app-root',
  imports: [RivalryHero, HeadToHead, FeaturedMatches, MatchArchive, MatchDialog],
  templateUrl: './app.html',
})
export class App {
  private readonly matchData = inject(MatchData);
  protected readonly matches = this.matchData.matches;
  protected readonly featuredIds = this.matchData.featuredMatchIds;
  protected readonly featured = this.featuredIds.flatMap((id) => {
    const match = this.matches.find((candidate) => candidate.id === id);
    return match ? [match] : [];
  });

  protected readonly record = computed(() => ({
    leeWins: this.matches.filter((match) => match.winner === 'lee').length,
    linWins: this.matches.filter((match) => match.winner === 'lin').length,
    total: this.matches.length,
  }));

  protected readonly selectedMatch = signal<Match | null>(null);
  private matchOpener: HTMLElement | null = null;

  protected openMatch({ match, trigger }: MatchSelection): void {
    this.matchOpener = trigger;
    this.selectedMatch.set(match);
  }

  protected closeMatch(): void {
    this.selectedMatch.set(null);
    this.matchOpener?.focus();
    this.matchOpener = null;
  }
}
