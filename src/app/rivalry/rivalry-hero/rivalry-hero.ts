import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-rivalry-hero',
  imports: [NgOptimizedImage],
  templateUrl: './rivalry-hero.html',
  styleUrl: './rivalry-hero.css',
})
export class RivalryHero {
  readonly total = input.required<number>();
}
