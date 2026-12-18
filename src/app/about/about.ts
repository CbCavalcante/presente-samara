import { Component } from '@angular/core';
import { CONTENT } from '../content';
import { Reveal } from '../reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  c = CONTENT.about;
}