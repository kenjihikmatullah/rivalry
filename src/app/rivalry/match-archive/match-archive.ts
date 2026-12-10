import { Component, computed, input, output, signal } from '@angular/core';
import type { Match, MatchSelection, PlayerId } from '../match';

type Filters = { year: number | null; tournament: string | null; winner: PlayerId | null };
const allMatches: Filters = { year: null, tournament: null, winner: null };

@Component({
  selector: 'app-match-archive',
  templateUrl: './match-archive.html',
})
export class MatchArchive {
  readonly matches = input.required<readonly Match[]>();
  readonly matchSelected = output<MatchSelection>();

  protected readonly filters = signal<Filters>(allMatches);
  protected readonly years = computed(() =>
    [...new Set(this.matches().map((match) => match.year))].sort((a, b) => b - a),
  );
  protected readonly tournaments = computed(() =>
    [...new Set(this.matches().map((match) => match.tournament))].sort(),
  );
  private readonly newestFirst = computed(() =>
    [...this.matches()].sort((a, b) => b.meetingNumber - a.meetingNumber),
  );

  protected readonly filteredMatches = computed(() => {
    const { year, tournament, winner } = this.filters();
    return this.newestFirst().filter(
      (match) =>
        (year === null || match.year === year) &&
        (tournament === null || match.tournament === tournament) &&
        (winner === null || match.winner === winner),
    );
  });

  protected setFilter<K extends keyof Filters>(key: K, value: Filters[K]): void {
    this.filters.update((filters) => ({ ...filters, [key]: value }));
  }

  protected resetFilters(): void {
    this.filters.set(allMatches);
  }
}
