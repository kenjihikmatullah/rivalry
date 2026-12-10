export type PlayerId = 'lee' | 'lin';

export interface MatchSource {
  readonly label: string;
  readonly url: string;
}

export interface MatchSelection {
  readonly match: Match;
  readonly trigger: HTMLElement;
}

export interface Match {
  readonly id: string;
  readonly meetingNumber: number;
  readonly year: number;
  readonly dateIso: string | null;
  readonly tournament: string;
  readonly round: string;
  readonly venue: string | null;
  readonly durationMinutes: number | null;
  readonly winner: PlayerId;
  readonly status: 'completed' | 'retired';
  readonly games: readonly { readonly lee: number; readonly lin: number }[];
  readonly highlight: string;
  readonly sources: readonly MatchSource[];
  readonly videoUrl?: string;
}
