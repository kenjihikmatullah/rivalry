import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-head-to-head',
  templateUrl: './head-to-head.html',
})
export class HeadToHead {
  readonly record = input.required<{ leeWins: number; linWins: number; total: number }>();

  protected readonly leeShare = computed(() => {
    const { leeWins, total } = this.record();
    return total ? (leeWins / total) * 100 : 0;
  });
}
