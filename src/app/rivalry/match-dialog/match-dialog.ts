import { DatePipe } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  input,
  output,
  viewChild,
} from '@angular/core';
import type { Match } from '../match';

@Component({
  selector: 'app-match-dialog',
  imports: [DatePipe],
  templateUrl: './match-dialog.html',
})
export class MatchDialog {
  readonly match = input.required<Match>();
  readonly featured = input.required<boolean>();
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly winnerName = computed(() =>
    this.match().winner === 'lee' ? 'Lee Chong Wei' : 'Lin Dan',
  );
  protected readonly watchUrl = computed(() =>
    this.featured() ? youtubeVideoUrl(this.match().videoUrl) : null,
  );

  constructor() {
    afterNextRender({ write: () => this.dialog().nativeElement.showModal() });
  }
}

function youtubeVideoUrl(value: string | undefined): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;

    let videoId: string | null = null;
    if (url.hostname === 'youtu.be') {
      videoId = url.pathname.slice(1);
    } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) {
      videoId =
        url.pathname === '/watch'
          ? url.searchParams.get('v')
          : (url.pathname.match(/^\/(?:shorts|live)\/([^/]+)$/)?.[1] ?? null);
    }

    return videoId && /^[\w-]{11}$/.test(videoId) ? url.href : null;
  } catch {
    return null;
  }
}
