import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('renders the Across the Net page', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('main, [role="main"]')).toHaveLength(1);
    expect(compiled.querySelector('main h1:not([hidden])')?.textContent?.trim()).toBe(
      'Across the Net',
    );
    expect(compiled.querySelector('nav, [role="navigation"]')).toBeNull();
  });
});
