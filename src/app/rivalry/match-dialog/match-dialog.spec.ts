import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import type { Match } from '../match';
import { MatchData } from '../match-data';
import { MatchDialog } from './match-dialog';

const rio: Match = {
  id: 'rio-2016',
  meetingNumber: 37,
  year: 2016,
  dateIso: '2016-08-19',
  tournament: 'Olympic Games',
  round: 'Semifinal',
  venue: 'Riocentro',
  durationMinutes: 83,
  winner: 'lee',
  status: 'completed',
  games: [
    { lee: 15, lin: 21 },
    { lee: 21, lin: 11 },
    { lee: 22, lin: 20 },
  ],
  highlight: 'Lee won the semifinal in three games.',
  sources: [{ label: 'Olympic match record', url: 'https://example.com/rio' }],
};

describe('MatchDialog', () => {
  const dialogPrototype = HTMLDialogElement.prototype;
  const needsDialogSupport = typeof dialogPrototype.showModal !== 'function';

  beforeEach(async () => {
    // jsdom has HTMLDialogElement but does not implement its modal methods.
    if (needsDialogSupport) {
      Object.defineProperties(dialogPrototype, {
        showModal: {
          configurable: true,
          value(this: HTMLDialogElement) {
            this.open = true;
          },
        },
        close: {
          configurable: true,
          value(this: HTMLDialogElement) {
            if (!this.open) return;
            this.open = false;
            this.dispatchEvent(new Event('close'));
          },
        },
      });
    }

    await TestBed.configureTestingModule({ imports: [MatchDialog] }).compileComponents();
  });

  afterEach(() => {
    if (needsDialogSupport) {
      Reflect.deleteProperty(dialogPrototype, 'showModal');
      Reflect.deleteProperty(dialogPrototype, 'close');
    }
  });

  async function render(match: Match = rio, featured = true) {
    const fixture = TestBed.createComponent(MatchDialog);
    const closed = vi.fn();
    fixture.componentInstance.closed.subscribe(closed);
    fixture.componentRef.setInput('match', match);
    fixture.componentRef.setInput('featured', featured);
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    return { dialog: host.querySelector('dialog')!, closed };
  }

  it('opens on insertion and shows a labeled dialog with the match result', async () => {
    const { dialog } = await render();

    expect(dialog.open).toBe(true);
    expect(dialog.querySelector('h2')?.id).toBe(dialog.getAttribute('aria-labelledby'));
    expect(dialog.querySelector('h2')?.textContent).toContain('Lee Chong Wei wins');
    expect(dialog.textContent).toContain('2016 · Olympic Games');
    expect(dialog.textContent).toContain('Semifinal');
    expect(dialog.textContent).toContain('August 19, 2016');
    expect(dialog.textContent).toContain('Riocentro');
    expect(dialog.textContent).toContain('83 minutes');
    expect(dialog.textContent).toContain(rio.highlight);
    expect(dialog.querySelector('a')?.textContent).toContain('Olympic match record');
  });

  it('labels the score columns and shows Lee’s points before Lin’s', async () => {
    const { dialog } = await render();

    expect(
      [...dialog.querySelectorAll('th[scope="col"]')].map((cell) => cell.textContent?.trim()),
    ).toEqual(['Game', 'Lee Chong Wei', 'Lin Dan']);
    expect(
      [...dialog.querySelectorAll('tbody tr')].map((row) =>
        [...row.querySelectorAll('td')].map((cell) => cell.textContent?.trim()),
      ),
    ).toEqual([
      ['15', '21'],
      ['21', '11'],
      ['22', '20'],
    ]);
  });

  it('marks the last game of a retirement incomplete and does not invent missing metadata', async () => {
    const { dialog } = await render({
      ...rio,
      dateIso: null,
      venue: null,
      durationMinutes: null,
      winner: 'lin',
      status: 'retired',
    });

    expect(dialog.querySelector('h2')?.textContent).toContain('Lin Dan wins');
    expect(dialog.textContent?.match(/Not verified/g)).toHaveLength(3);
    const gameLabels = [...dialog.querySelectorAll('tbody th')].map((cell) =>
      cell.textContent?.replace(/\s+/g, ' ').trim(),
    );
    expect(gameLabels).toEqual(['Game 1', 'Game 2', 'Game 3 (incomplete)']);
  });

  it('offers a disabled Watch match action with a note when a featured video is missing', async () => {
    const { dialog } = await render();

    expect(dialog.querySelector('button[disabled]')?.textContent).toContain('Watch match');
    expect(dialog.textContent).toContain('Video link coming later.');
    expect(dialog.querySelectorAll('a')).toHaveLength(1);
  });

  it.each(['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://youtu.be/dQw4w9WgXcQ?t=42'])(
    'links directly to a featured YouTube video in a safe new tab: %s',
    async (videoUrl) => {
      const { dialog } = await render({ ...rio, videoUrl });
      const link = dialog.querySelector<HTMLAnchorElement>(`a[href="${videoUrl}"]`);

      expect(link?.textContent).toContain('Watch match on YouTube');
      expect(link?.target).toBe('_blank');
      expect(link?.rel).toBe('noopener noreferrer');
    },
  );

  it.each([
    ['london-2012', 'ytjD4f_I0sc'],
    ['rio-2016', 'Hf-n1yfd8II'],
    ['birmingham-2018', 'NVluiq7hLg8'],
  ])('shows the supplied YouTube video for %s', async (matchId, videoId) => {
    const { matches, featuredMatchIds } = TestBed.inject(MatchData);
    const match = matches.find(({ id }) => id === matchId)!;
    const { dialog } = await render(match, featuredMatchIds.includes(matchId));
    const url = `https://www.youtube.com/watch?v=${videoId}`;

    const link = [...dialog.querySelectorAll('a')].find((anchor) =>
      anchor.textContent.includes('Watch match on YouTube'),
    );
    expect(link?.href).toBe(url);
  });

  it.each([
    'javascript:alert(1)',
    'http://www.youtube.com/watch?v=dQw4w9WgXcQ',
    'https://youtube.com.example.com/watch?v=dQw4w9WgXcQ',
    'https://www.youtube.com/redirect?q=https://example.com',
    'https://www.youtube.com/watch',
  ])('does not turn a non-video or unsafe URL into a link: %s', async (videoUrl) => {
    const { dialog } = await render({ ...rio, videoUrl });

    expect(dialog.querySelectorAll('a')).toHaveLength(1);
    expect(dialog.querySelector('button[disabled]')?.textContent).toContain('Watch match');
  });

  it('hides the entire watch action for non-featured matches even when a URL is supplied', async () => {
    const { dialog } = await render(
      { ...rio, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
      false,
    );

    expect(dialog.textContent).not.toContain('Watch match');
    expect(dialog.textContent).not.toContain('Video link coming later.');
  });

  it('closes and emits once when the visible close button is activated', async () => {
    const { dialog, closed } = await render();

    dialog.querySelector<HTMLButtonElement>('button[aria-label="Close match details"]')!.click();

    expect(dialog.open).toBe(false);
    await vi.waitFor(() => expect(closed).toHaveBeenCalledTimes(1));
  });

  it('emits on the native close event, which is also how the browser reports Escape dismissal', async () => {
    const { dialog, closed } = await render();

    dialog.close();

    await vi.waitFor(() => expect(closed).toHaveBeenCalledTimes(1));
  });
});
