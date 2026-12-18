import { Component, ElementRef, viewChild } from '@angular/core';
import { CONTENT } from './content';
import { About } from './about/about';
import { Devotions } from './devotions/devotions';
import { VideoCarousel } from './video-carousel/video-carousel';
import { Icon } from './icon';
import { Reveal } from './reveal';

@Component({
  selector: 'app-root',
  imports: [About, Devotions, VideoCarousel, Icon, Reveal],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  host: { '(window:scroll)': 'onScroll()' },
})
export class App {
  c = CONTENT;
  year = new Date().getFullYear();

  private bar = viewChild.required<ElementRef<HTMLElement>>('bar');
  private hero = viewChild.required<ElementRef<HTMLElement>>('hero');
  private ticking = false;

  onScroll() {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      this.bar().nativeElement.style.transform = `scaleX(${p})`;

      const h = this.hero().nativeElement;
      const hp = Math.min(Math.max(window.scrollY / h.offsetHeight, 0), 1);
      h.style.setProperty('--hero-p', hp.toFixed(3));
      this.ticking = false;
    });
  }

  toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}