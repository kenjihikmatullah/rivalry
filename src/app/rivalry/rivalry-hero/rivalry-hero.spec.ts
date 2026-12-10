import { TestBed } from '@angular/core/testing';
import { RivalryHero } from './rivalry-hero';

describe('RivalryHero', () => {
  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(RivalryHero);
    fixture.componentRef.setInput('total', 41);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders one page heading and a link to the match archive', async () => {
    const hero = await render();

    expect([...hero.querySelectorAll('h1')].map((heading) => heading.textContent.trim())).toEqual([
      'The Greatest Rivalry',
    ]);
    expect(hero.querySelector('a[href="#every-match"]')?.textContent).toContain('Every match');
    expect(hero.textContent).toContain('41 meetings across 14 years');
  });

  it('identifies both flags and displays the photo attribution', async () => {
    const hero = await render();

    expect(hero.querySelector('img[alt="Malaysia"]')).not.toBeNull();
    expect(hero.querySelector('img[alt="China"]')).not.toBeNull();
    expect(hero.querySelector('a[href*="commons.wikimedia.org"]')?.textContent).toContain(
      'Antony Stanley',
    );
    expect(
      hero.querySelector('a[href="https://creativecommons.org/licenses/by-sa/2.0/"]'),
    ).not.toBeNull();
    expect(hero.textContent).toContain('Resized and converted to WebP');
  });
});
