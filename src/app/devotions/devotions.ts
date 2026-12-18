import { Component } from '@angular/core';
import { CONTENT } from '../content';
import { Icon } from '../icon';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-devotions',
  imports: [Icon, Reveal],
  templateUrl: './devotions.html',
  styleUrl: './devotions.scss',
})
export class Devotions {
  c = CONTENT.devotions;
  tools = ['square', 'saw', 'lily', 'plane', 'staff'] as const;

  pad(n: number) {
    return n < 10 ? '0' + n : String(n);
  }
}