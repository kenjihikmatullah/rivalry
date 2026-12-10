import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('renders The Greatest Rivalry page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('main, [role="main"]')).toHaveLength(1);
    expect(compiled.querySelector('main h1:not([hidden])')?.textContent?.trim()).toBe(
      'The Greatest Rivalry',
    );
    expect(compiled.querySelector('nav, [role="navigation"]')).toBeNull();
  });

  it('lists all 40 matches newest first', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const rows = page.querySelectorAll('button[data-archive-match]');

    expect(rows).toHaveLength(40);
    expect(rows[0]?.getAttribute('data-archive-match')).toBe('birmingham-2018');
    expect(rows[39]?.getAttribute('data-archive-match')).toBe('thomas-cup-qualifiers-2004');
  });

  it('combines archive filters, retains all choices, and resets without changing the record', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const select = async (id: string, value: string) => {
      const field = page.querySelector<HTMLSelectElement>(`#${id}`)!;
      field.value = value;
      field.dispatchEvent(new Event('change'));
      await fixture.whenStable();
    };

    await select('year-filter', '2016');
    await select('tournament-filter', 'Olympic Games');
    await select('winner-filter', 'lee');
    expect(
      [...page.querySelectorAll('button[data-archive-match]')].map((row) =>
        row.getAttribute('data-archive-match'),
      ),
    ).toEqual(['rio-2016']);
    expect(page.querySelector('#year-filter option[value="2004"]')).not.toBeNull();
    expect(
      page.querySelector('#tournament-filter option[value="All England Open"]'),
    ).not.toBeNull();

    await select('winner-filter', 'lin');
    expect(page.querySelector('[role="status"]')?.textContent).toContain('0 matches');
    expect(page.textContent).toContain('No matches fit these filters');
    expect(page.querySelector('#win-chart')?.getAttribute('aria-label')).toBe(
      'Match wins: Lee Chong Wei 12, Lin Dan 28',
    );

    page.querySelector<HTMLButtonElement>('#reset-filters')!.click();
    await fixture.whenStable();
    expect(page.querySelectorAll('button[data-archive-match]')).toHaveLength(40);
    expect([...page.querySelectorAll('select')].map((field) => field.value)).toEqual(['', '', '']);
  });

  it('opens the same London match from both entry points and returns focus to each opener', async () => {
    // The unit-test DOM lacks the native dialog methods; the browser check covers actual modality.
    const prototype = HTMLDialogElement.prototype;
    const showModal = prototype.showModal;
    const close = prototype.close;
    prototype.showModal ??= function () {
      this.open = true;
    };
    prototype.close ??= function () {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    };

    try {
      const fixture = TestBed.createComponent(App);
      await fixture.whenStable();
      const page = fixture.nativeElement as HTMLElement;
      const contents: string[] = [];

      for (const kind of ['featured', 'archive']) {
        const opener = page.querySelector<HTMLButtonElement>(
          `button[data-${kind}-match="london-2012"]`,
        )!;
        opener.focus();
        opener.click();
        await fixture.whenStable();

        const dialog = page.querySelector('dialog[open]');
        expect(dialog).not.toBeNull();
        expect(dialog?.textContent).toContain('Lin Dan wins');
        expect(
          [...dialog!.querySelectorAll('thead th')].map((cell) => cell.textContent.trim()),
        ).toEqual(['Game', 'Lee Chong Wei', 'Lin Dan']);
        expect(
          [...dialog!.querySelectorAll('tbody tr')].map((row) =>
            [...row.querySelectorAll('td')].map((cell) => Number(cell.textContent)),
          ),
        ).toEqual([
          [21, 15],
          [10, 21],
          [19, 21],
        ]);
        const watchLink = [...dialog!.querySelectorAll('a')].find((link) =>
          link.textContent.includes('Watch match on YouTube'),
        );
        expect(watchLink?.href, `${kind} entry point`).toBe(
          'https://www.youtube.com/watch?v=ytjD4f_I0sc',
        );
        contents.push(dialog?.textContent ?? '');

        dialog
          ?.querySelector<HTMLButtonElement>('button[aria-label="Close match details"]')
          ?.click();
        await fixture.whenStable();
        expect(page.querySelector('dialog[open]')).toBeNull();
        expect(document.activeElement).toBe(opener);
      }

      expect(contents[0]).toBe(contents[1]);
    } finally {
      prototype.showModal = showModal;
      prototype.close = close;
    }
  });
});
