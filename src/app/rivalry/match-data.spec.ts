import { TestBed } from '@angular/core/testing';
import { MatchData } from './match-data';

describe('MatchData', () => {
  const getData = () => TestBed.inject(MatchData);

  it('contains 40 unique records numbered in chronological order', () => {
    const { matches } = getData();
    expect(matches.map((match) => match.meetingNumber)).toEqual(
      Array.from({ length: 40 }, (_, index) => index + 1),
    );
    expect(new Set(matches.map((match) => match.id)).size).toBe(40);
    expect(matches.map((match) => match.year)).toEqual(
      matches.map((match) => match.year).sort((a, b) => a - b),
    );
    expect(matches.at(0)?.year).toBe(2004);
    expect(matches.at(-1)?.year).toBe(2018);
  });

  it('records 12 Lee wins and 28 Lin wins', () => {
    const { matches } = getData();
    expect(matches.filter((match) => match.winner === 'lee')).toHaveLength(12);
    expect(matches.filter((match) => match.winner === 'lin')).toHaveLength(28);
  });

  it('gives every match a distinct highlight and a labeled source', () => {
    const { matches } = getData();
    expect(matches.filter((match) => match.highlight.trim())).toHaveLength(40);
    expect(new Set(matches.map((match) => match.highlight)).size).toBe(40);
    expect(
      matches.filter((match) =>
        match.sources.some((source) => source.label.trim() && source.url.startsWith('https://')),
      ),
    ).toHaveLength(40);
  });

  it('identifies the 3 featured matches in order and reserves videos for them', () => {
    const { matches, featuredMatchIds } = getData();
    expect(featuredMatchIds.map((id) => matches.find((match) => match.id === id))).toEqual([
      expect.objectContaining({ dateIso: '2012-08-05', tournament: 'Olympic Games' }),
      expect.objectContaining({ dateIso: '2016-08-19', tournament: 'Olympic Games' }),
      expect.objectContaining({ dateIso: '2018-03-16', tournament: 'All England Open' }),
    ]);
    expect(
      matches.filter((match) => match.videoUrl && !featuredMatchIds.includes(match.id)),
    ).toEqual([]);
  });

  it('preserves both started retirements and their incomplete last games', () => {
    const { matches } = getData();
    const retirements = matches.filter((match) => match.status === 'retired');
    expect(retirements.map((match) => [match.id, match.winner, match.games.at(-1)])).toEqual([
      ['all-england-2012', 'lin', { lee: 2, lin: 6 }],
      ['world-championships-2013', 'lin', { lee: 17, lin: 20 }],
    ]);
  });

  it('keeps Lee first in the London and Rio scores regardless of the winner', () => {
    const { matches } = getData();
    expect(matches.find((match) => match.id === 'london-2012')).toMatchObject({
      winner: 'lin',
      games: [
        { lee: 21, lin: 15 },
        { lee: 10, lin: 21 },
        { lee: 19, lin: 21 },
      ],
    });
    expect(matches.find((match) => match.id === 'rio-2016')).toMatchObject({
      winner: 'lee',
      durationMinutes: 83,
      games: [
        { lee: 15, lin: 21 },
        { lee: 21, lin: 11 },
        { lee: 22, lin: 20 },
      ],
    });
  });

  it('records a game score for every match that started', () => {
    const { matches } = getData();
    expect(matches.filter((match) => match.games.length >= 2)).toHaveLength(40);
  });
});
